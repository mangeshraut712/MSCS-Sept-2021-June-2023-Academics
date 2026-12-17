"""Run starter labs, a course, a quarter or the full study edition. Builds stay in temporary folders."""
import argparse
from pathlib import Path
import os
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
LABS = {
    '01-fall-2021/cs510-artificial-intelligence': ['sentiment.py'],
    '01-fall-2021/coop500-career-development': ['pitch.py'],
    '01-fall-2021/cs521-recursion': ['check_recitation.py', 'test_practice.py', 'practice_project.py'],
    '01-fall-2021/se575-software-design': ['IndexDemo.java'],
    '02-winter-2022/cs502-data-structures': ['Josephus.java'],
    '02-winter-2022/cs504-design-patterns': ['DesignDemo.java'],
    '02-winter-2022/dsci501-quantitative-foundations': ['numerical_checks.py'],
    '02-winter-2022/info608-human-computer-interaction': ['ratings.py'],
    '03-spring-2022/cs501-programming': ['Recipe.java'],
    '03-spring-2022/cs503-systems-basics': ['Threads.c'],
    '03-spring-2022/info648-healthcare-informatics': ['allocations.py'],
    '04-summer-2022/cs521-algorithms': ['practice.py', 'HeavyHitters.java'],
    '04-summer-2022/dsci521-data-analysis': ['overlap.py'],
    '05-winter-2023/cs500-databases': ['check.py'],
    '05-winter-2023/cs530-user-interfaces': ['test.js'],
    '05-winter-2023/cs543-operating-systems': ['test_written.py', 'exam_controller.c'],
    '06-spring-2023/cs583-computer-vision': ['testHW4.m'],
}


# These introductory labs run with Python and its standard library alone.
STARTER = [key for key in LABS if key.split('/')[1].startswith(
    ('cs510-', 'coop500-', 'cs521-recursion', 'info608-', 'info648-', 'dsci521-', 'cs500-')
)]
QUARTERS = list(dict.fromkeys(key.split('/')[0] for key in LABS))


def exercise(folder, entry, tmp):
    def run(*cmd, expected=0):
        result = subprocess.run(cmd, cwd=folder, capture_output=True, text=True,
                                env={k: v for k, v in os.environ.items() if k != 'PYTHONOPTIMIZE'},
                                timeout=120)
        if result.returncode != expected:
            raise RuntimeError(f"{cmd[0]} exited {result.returncode}\n{result.stderr}{result.stdout}")
        return result.stdout.strip()

    if entry.endswith('.py'):
        return run(sys.executable, '-B', entry)
    if entry.endswith('.js'):
        return run('node', entry)
    if entry.endswith('.java'):
        run('javac', '-encoding', 'UTF-8', '-d', tmp, *sorted(folder.glob('*.java')))
        def java(*args):
            return run('java', '-ea', '-cp', tmp, Path(entry).stem, *args)
        if entry == 'HeavyHitters.java':
            for data, output in [([], '[]'), ([1, 2, 3], '[]'), ([1, 2, 1, 2], '[1, 2]'),
                                 ([5, 5, 2], '[5]')]:
                if java(*map(str, data)) != output:
                    raise ValueError(f"Unexpected heavy hitters for {data}")
            return java('2', '1', '1', '2')
        return java()
    if entry.endswith('.c'):
        exe = tmp / 'lab'
        run('cc', '-std=c11', '-Wall', '-Wextra', '-Werror', '-pthread', entry, '-o', exe)
        if entry == 'Threads.c':
            a, b = tmp / 'first', tmp / 'second'
            a.write_bytes(b'abc' + bytes(1000))
            b.write_bytes(bytes(range(256)))
            run(exe, a, tmp / 'absent', expected=1)
            output = run(exe, a, b)
            if output != 'count=1259':
                raise ValueError(output)
            return output
        return run(exe)
    if entry.endswith('.m'):
        octave = os.environ.get('OCTAVE') or shutil.which('octave-cli') or shutil.which('octave')
        if octave:
            return run(octave, '-qf', '--eval', 'testHW4')
        return run(os.environ.get('MATLAB', 'matlab'), '-batch', 'testHW4')
    raise ValueError(entry)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument('lab', nargs='?', choices=list(LABS))
    scope.add_argument('--starter', action='store_true', help='Python standard library labs only')
    scope.add_argument('--quarter', choices=QUARTERS, help='run a single quarter')
    parser.add_argument('--list', action='store_true')
    parser.add_argument('--coursework', action='store_true', help='run the extended course checks')
    args = parser.parse_args()
    selected = [args.lab] if args.lab else list(LABS)
    if args.starter:
        if args.coursework:
            parser.error('--starter applies to introductory labs only')
        selected = STARTER
    elif args.quarter:
        selected = [key for key in LABS if key.startswith(args.quarter + '/')]
    if args.list:
        print(*selected, sep='\n')
        return
    if args.coursework:
        env = dict(os.environ, PYTHONDONTWRITEBYTECODE='1')
        env.pop('PYTHONOPTIMIZE', None)
        passed = 0
        for name in selected:
            print('Checking', name, flush=True)
            folder = ROOT / name / 'coursework'
            flags = ['--full'] if '/dsci521-' in name else []
            try:
                subprocess.run([sys.executable, '-B', 'verify.py', *flags], cwd=folder,
                               env=env, check=True, timeout=300)
            except (OSError, subprocess.SubprocessError) as error:
                print('FAIL', name, error, file=sys.stderr)
            else:
                passed += 1
                print('PASS', name, flush=True)
        print(f'{passed}/{len(selected)} coursework suites passed')
        if passed != len(selected):
            raise SystemExit(1)
        return
    failures = []
    for name in selected:
        try:
            with TemporaryDirectory() as tmp:
                for entry in LABS[name]:
                    output = exercise(ROOT / name, entry, Path(tmp))
                    if output:
                        print(output)
            print('PASS', name, flush=True)
        except (OSError, RuntimeError, ValueError, subprocess.TimeoutExpired) as error:
            print('FAIL', name, error, file=sys.stderr)
            failures.append(name)
    print(f"{len(selected) - len(failures)}/{len(selected)} labs passed")
    if failures:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
