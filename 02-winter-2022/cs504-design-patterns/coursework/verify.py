"""Run CS 504 exercises in separate temporary classpaths with JDK 17+."""
from pathlib import Path
from subprocess import PIPE, run
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
BASE = """
Warrior a = new AggressiveWarrior.Builder(2).build();
Warrior b = new DefensiveWarrior.Builder(2).build();
assert a.getAttack()==3 && a.getDefense()==2;
assert b.getAttack()==2 && b.getDefense()==3;
try { new DefensiveWarrior.Builder(0).build(); throw new AssertionError(); }
catch (IllegalStateException expected) {}
for (Warrior.Builder builder : new Warrior.Builder[] {
        new AggressiveWarrior.Builder(1), new DefensiveWarrior.Builder(1)}) {
    Warrior first = builder.attack(8).defense(7).build();
    Warrior second = builder.attack(4).build();
    assert first != second && first.getAttack()==8 && second.getAttack()==4;
    assert first.getClass()==second.getClass() && second.getDefense()==7;
    try { builder.defense(-1).build(); throw new AssertionError(); }
    catch (IllegalStateException expected) {}
    assert first.getDefense()==7 && second.getDefense()==7;
}
"""
POWER = """
assert a.calculateAttack()==7 && b.calculateDefense()==7;
assert a.calculatePower()==12.5 && b.calculatePower()==12.5;
"""
STACK = """
Warrior x = new StrongWarriorDecorator(new ArmoredWarriorDecorator(a));
Warrior y = new ArmoredWarriorDecorator(new StrongWarriorDecorator(b));
assert x.getLevel()==2 && y.getLevel()==2;
assert x.getAttack()==6 && x.getDefense()==4 && x.calculatePower()==19;
assert y.getAttack()==4 && y.getDefense()==6 && y.calculatePower()==19;
assert a.calculatePower()==12.5 && b.calculatePower()==12.5;
"""
DUEL = """
CombatContext c = new CombatContext();
Warrior[] winners = {a,b,a,b,b};
assert c.getCombateState().size()==5;
for (int i=0;i<5;i++) assert c.getCombateState().get(i).fight(a,b)==winners[i];
assert new Combat(c).duel(a,b)==b;
assert new Combat(c).duel(x,b)==x;
"""


def check(folder, number=0):
    with TemporaryDirectory() as tmp:
        out = Path(tmp)
        sources = list(folder.glob('*.java'))
        if number >= 5:
            test = out / 'Checks.java'
            body = ''.join([BASE, POWER, STACK, DUEL][:number-4])
            test.write_text('class Checks { public static void main(String[] args) {'
                            + body + '}}')
            sources.append(test)
        elif not number and folder.name != 'Final':
            sources.append(ROOT / 'UML/SortChecks.java')
            if folder.name == 'midterm':
                test = out / 'Pay.java'
                test.write_text("""class Pay { public static void main(String[] args) {
                    assert new Managers("M", 200., 15.).calculateBonus() == 215.;
                    assert new Engineers("E", 180., 10.).calculateBonus() == 190.;
                }}""")
                sources.append(test)
        run(['javac', '-d', tmp, *sources], check=True)

        def java(name, commands=''):
            return run(['java', '-Duser.language=en', '-Duser.country=US', '-ea', '-cp', tmp, name], cwd=tmp, input=commands,
                       text=True, stdout=PIPE, timeout=15, check=True).stdout

        if number >= 5:
            java('Checks')
        elif number:
            spaces = '  Zebra   apple\tpear  \n\n  \n'
            rotations = ['apple pear Zebra', 'pear Zebra apple', 'Zebra apple pear']
            if number == 1:
                (out / 'kwic.txt').write_text(spaces)
                java('MasterControl')
                assert (out / 'kwic_output.txt').read_text().splitlines() == rotations
            else:
                route = '' if number == 2 else 'CONSOLE\nCONSOLE\n'
                lines = java('MasterControl', route + spaces + '-1\n').splitlines()
                assert lines[lines.index('Please enter lines to add, then enter -1 to finish:')+1:] == rotations, lines
            data = 'red blue sky\nitem-10\ngo go\n'
            expected = ['blue sky red', 'go go', 'go go', 'item-10',
                        'red blue sky', 'sky red blue']
            if number in (3, 4):
                for menu, field in [('INVALID\n', 'input'), ('FILE\nINVALID\n', 'output')]:
                    failed = run(['java', '-cp', tmp, 'MasterControl'], cwd=tmp,
                                 input=menu, text=True, capture_output=True, timeout=15)
                    assert failed.returncode != 0, failed
                    assert f'Expected FILE or CONSOLE for {field}' in failed.stderr, failed
                    assert not (out / 'kwic_output.txt').exists()
                (out / 'kwic.txt').write_text(data)
                lines = java('MasterControl', 'FILE\nCONSOLE\n').splitlines()
                assert lines[-len(expected):] == expected, lines
                (out / 'kwic.txt').unlink()
                java('MasterControl', 'CONSOLE\nFILE\n' + data + '-1\n')
                assert (out / 'kwic_output.txt').read_text().splitlines() == expected
                (out / 'kwic_output.txt').unlink()
                for filename in ('kwic.txt', 'kwic_output.txt'):
                    if filename == 'kwic_output.txt':
                        (out / 'kwic.txt').write_text(data)
                        (out / filename).mkdir()
                    failed = run(['java', '-cp', tmp, 'MasterControl'], cwd=tmp,
                                 input='FILE\nFILE\n', text=True, capture_output=True, timeout=15)
                    assert failed.returncode != 0, failed
                    assert f'UncheckedIOException: Cannot open {filename}' in failed.stderr, failed
                    assert 'NullPointerException' not in failed.stderr, failed
                (out / 'kwic_output.txt').rmdir()
            if number != 2:
                (out / 'kwic.txt').write_text(data)
                java('MasterControl', '' if number == 1 else 'FILE\nFILE\n')
                assert (out / 'kwic_output.txt').read_text().splitlines() == expected
            if number != 1:
                menu = '' if number == 2 else 'CONSOLE\nCONSOLE\n'
                lines = java('MasterControl', menu + data + '-1\n').splitlines()
                assert lines[-len(expected):] == expected, lines
        elif folder.name == 'Final':
            java('CookieChecks')
            for order, reason in [('regular\n', 'Incomplete order'),
                                  ('regular\nraisins\nsquare\n', 'Unknown shape: SQUARE')]:
                rejected = run(['java', '-cp', tmp, 'CookieVendingMachine'], cwd=tmp,
                               input=order, text=True, capture_output=True, timeout=15)
                assert rejected.returncode == 1, rejected
                assert rejected.stderr.strip() == f'Invalid order: {reason}', rejected
                assert 'Dispensed' not in rejected.stdout, rejected
            for base, b in [('regular', 100), ('gluten-free', 125), ('vegan', 150)]:
                for content, c in [('raisins', 50), ('walnuts', 50), ('chocolate chips', 25)]:
                    for shape, h in [('circle', 0), ('star', 25), ('heart', 50)]:
                        order = f'{base}\n{content}\n{shape}\n0,0,0,0,0,1\n'
                        result = java('CookieVendingMachine', order)
                        cost = b+c+h
                        assert f'Total ${cost/100:.2f}' in result, result
                        assert f'Change ${(500-cost)/100:.2f}' in result, result
            prefix = 'regular\nraisins\ncircle\n'
            assert 'Refund $1.49' in java('CookieVendingMachine', prefix + '9,1,1,1,1,0\n')
            assert 'Change $0.00' in java('CookieVendingMachine', prefix + '10,1,1,1,1,0\n')
            assert '0.50' in java('CookieVendingMachine', 'regular\nraisins\ncircle\n0,0,0,0,2,0\n')
        else:
            java('SortChecks')
            if folder.name == 'midterm':
                java('Pay')
                assert java('PayReport').strip() == 'People 3, minimum 61200.00, maximum 86500.00'
            if folder.name == 'midtermfinal':
                java('StrategyChecks')
            if (out / 'Corporation.class').exists() and 'main(' in (folder / 'Corporation.java').read_text():
                result = java('Corporation')
                if folder.name in ('1', '2', '3'):
                    assert result.splitlines() == [
                        'People 3, minimum 60000.00, maximum 72000.00',
                        'Sample engineer IDs [E1, E2, E3]',
                        'People 2, minimum 84000.00, maximum 93000.00',
                        'Sample manager IDs [M1, M2]'], result
                if folder.name == 'midtermfinal':
                    assert result.strip() == 'People 3, minimum 10100.00, maximum 101000.00', result
        print(folder.name, 'passed', flush=True)


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit("Run without Python optimization to enable assertions")
    for i in range(1, 9):
        check(ROOT / f'A{i}', i)
    for name in ('1', '2', '3', 'midterm', 'midtermfinal', 'Final'):
        check(ROOT / 'UML' / name)
