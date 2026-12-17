from pathlib import Path
from tempfile import TemporaryDirectory

from flask import Flask, g, jsonify, render_template, request

from db import Database, initialize

demo = TemporaryDirectory()
DATABASE_PATH = Path(demo.name) / 'bikes.db'
initialize(DATABASE_PATH)

app = Flask(__name__)

def get_db():
    db = getattr(g, '_database', None)
    if db is None:
        db = g._database = Database(DATABASE_PATH)
    return db


@app.teardown_appcontext
def close_db(exception):
    db = g.pop('_database', None)
    if db is not None:
        db.close()


@app.route('/')
def home():
    return render_template('home.html')


@app.route('/about')
def about():
    return render_template('about.html')


@app.route('/rent')
def bikes():
    return render_template('rent.html')


@app.route('/api/get_bikes', methods=['GET'])
def api_get_bikes():
    return jsonify(get_db().get_bikes())


@app.route('/api/update_bikes', methods=['POST'])
def api_bikes():
    bike_id = request.form.get('id')
    available = request.form.get('available', type=int)
    if not bike_id or available not in range(4):
        return jsonify(error='Provide a bike id and an availability of 0 to 3.'), 400
    db = get_db()
    expected = request.form.get('expected', type=int)
    if expected not in range(4) or abs(available - expected) != 1:
        return jsonify(error='Change the displayed count by one unit.'), 400
    if not db.update_bikes(bike_id, available, expected):
        bikes = db.get_bikes()
        if not any(bike['id'] == bike_id for bike in bikes):
            return jsonify(error='Bike not found.'), 404
        return jsonify(error='Availability changed. No change was made.', bikes=bikes), 409
    return jsonify(db.get_bikes())


@app.route('/api/reset_bikes', methods=['POST'])
def api_reset_bikes():
    available = request.form.get('available', type=int)
    if available not in range(4):
        return jsonify(error='Provide an availability of 0 to 3.'), 400
    db = get_db()
    db.reset_bikes(available)
    return jsonify(db.get_bikes())


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080)
