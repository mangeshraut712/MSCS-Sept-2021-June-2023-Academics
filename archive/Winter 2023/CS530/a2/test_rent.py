"""Exercise the rental API against a disposable copy of the course inventory."""

import shutil
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier
import sqlite3
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

import run


class RentalTests(unittest.TestCase):
    def setUp(self):
        folder = TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        path = Path(folder.name) / 'bikes.db'
        shutil.copyfile(Path(__file__).with_name('bikes.db'), path)
        override = patch.object(run, 'DATABASE_PATH', path)
        override.start()
        self.addCleanup(override.stop)
        self.client = run.app.test_client()

    def test_connection_lifetime(self):
        with run.app.app_context():
            db = run.get_db()
            self.assertIs(db, run.get_db())
        with self.assertRaises(sqlite3.ProgrammingError):
            db.get_num_bikes()

    def test_update_and_reset(self):
        bikes = self.client.get('/api/get_bikes').get_json()
        self.assertEqual(len(bikes), 10)
        bikes[0]['available'] = 2
        updated = self.client.post('/api/update_bikes', data={'id': bikes[0]['id'], 'available': 2, 'expected': 3})
        self.assertEqual(updated.get_json(), bikes)
        self.assertEqual(self.client.get('/api/get_bikes').get_json(), bikes)
        reset = self.client.post('/api/reset_bikes', data={'available': 3})
        self.assertEqual([b['available'] for b in reset.get_json()], [3] * len(bikes))

    def test_invalid_changes_leave_inventory_intact(self):
        before = self.client.get('/api/get_bikes').get_json()
        for endpoint in ['/api/update_bikes', '/api/reset_bikes']:
            for count in [-1, 4, '2.5', 'invalid', '']:
                response = self.client.post(endpoint, data={'id': 'b1', 'available': count})
                self.assertEqual(response.status_code, 400)
        response = self.client.post('/api/update_bikes', data={'id': 'unknown', 'available': 1, 'expected': 2})
        self.assertEqual(response.status_code, 404)
        self.assertEqual(self.client.get('/api/get_bikes').get_json(), before)

    def test_simultaneous_last_unit(self):
        self.client.post('/api/reset_bikes', data={'available': 1})
        gate = Barrier(2)
        def rent(_):
            client = run.app.test_client()
            gate.wait(timeout=5)
            return client.post('/api/update_bikes',
                               data={'id': 'b1', 'expected': 1, 'available': 0})
        with ThreadPoolExecutor(max_workers=2) as pool:
            replies = list(pool.map(rent, range(2)))
        self.assertEqual(sorted(r.status_code for r in replies), [200, 409])
        current = self.client.get('/api/get_bikes').get_json()
        self.assertEqual([b['available'] for b in current], [0] + [1]*9)
        conflict = next(r for r in replies if r.status_code == 409)
        self.assertEqual(conflict.get_json()['bikes'], current)

    def test_missing_stale_or_multi_unit_update(self):
        for expected, status in [(None, 400), ('bad', 400), (3, 400), (2, 409)]:
            reply = self.client.post('/api/update_bikes',
                                     data={'id': 'b1', 'available': 1, 'expected': expected})
            self.assertEqual(reply.status_code, status)
        self.assertEqual(self.client.get('/api/get_bikes').get_json()[0]['available'], 3)

    @unittest.skipUnless(shutil.which('sqlite3'), 'SQLite command-line tool required')
    def test_rebuild_demo_inventory(self):
        import subprocess

        app_dir = Path(__file__).resolve().parent
        rebuilt = run.DATABASE_PATH.with_name('rebuilt.db')
        script = (app_dir / 'dev' / 'rebuild.sql').read_text()
        subprocess.run(['sqlite3', '-batch', str(rebuilt)], input=script,
                       cwd=app_dir, text=True, check=True)
        original = self.client.get('/api/get_bikes').get_json()
        with patch.object(run, 'DATABASE_PATH', rebuilt):
            self.assertEqual(self.client.get('/api/get_bikes').get_json(), original)
            response = self.client.post('/api/update_bikes',
                                        data={'id': 'b10', 'expected': 3, 'available': 2})
            self.assertEqual(response.status_code, 200)
            repeated = subprocess.run(['sqlite3', '-batch', str(rebuilt)], input=script,
                                      cwd=app_dir, text=True, capture_output=True)
            self.assertNotEqual(repeated.returncode, 0)
            self.assertEqual(self.client.get('/api/get_bikes').get_json(), response.get_json())

    def test_rent_and_return_at_limits(self):
        for old, new in [(3, 2), (2, 1), (1, 0), (0, -1), (0, 1), (1, 2), (2, 3), (3, 4)]:
            with self.subTest(old=old, new=new):
                reply = self.client.post('/api/update_bikes',
                                         data={'id': 'b1', 'expected': old, 'available': new})
                valid = new in range(4)
                self.assertEqual(reply.status_code, 200 if valid else 400)
                rows = self.client.get('/api/get_bikes').get_json()
                self.assertEqual([r['available'] for r in rows], [new if valid else old] + [3] * 9)
