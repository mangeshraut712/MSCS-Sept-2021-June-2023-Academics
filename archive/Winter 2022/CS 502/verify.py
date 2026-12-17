"""CS 502 checks. Model only the instructions in the seven assembly examples."""
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent


def simulate(hw, q, **inputs):
    path = ROOT / f'student_homework{hw}/question{q}.txt'
    labels, data, code, stack = {}, {}, [], []
    for line in path.read_text().splitlines():
        line = line.split(';')[0].strip()
        if ':' in line:
            label, line = line.split(':')
            labels[label] = len(code)
        fields = line.replace(',', ' ').split()
        if not fields:
            continue
        if fields[0] == 'DB':
            if fields[1].startswith('"'):
                for i, c in enumerate(fields[1].strip('"')):
                    data[64+i] = ord(c)
            elif label != 'text':
                data[label] = inputs.get(label, int(fields[1]))
        else:
            code.append(fields)
    data['text'] = 64
    data.update(dict.fromkeys("ABCD", 0))
    pc = 0
    def key(arg):
        if arg.startswith('['):
            name = arg[1:-1]
            if name.startswith('SP+'):
                return -int(name[3:])
            return int(name) if name.isdigit() else data[name] if name in ('C','D') else name
        return arg
    def read(arg):
        return int(arg) if arg.isdigit() else data[key(arg)]
    for _ in range(5000):
        op, *args = code[pc]
        pc += 1
        if op == 'HLT':
            assert not stack
            return data
        if op == 'RET':
            pc = stack.pop()
            continue
        a = args[0]
        k = key(a)
        if op == 'MOV':
            src = key(args[1])
            value = stack[src] if isinstance(src, int) and src < 0 else read(args[1])
            if isinstance(k, int) and k < 0:
                stack[k] = value
            else:
                data[k] = value
        elif op == 'CMP': equal = read(a) == read(args[1])
        elif op in ('JMP','JZ','JNZ','CALL'):
            if op == 'CALL': stack.append(pc)
            if op in ('JMP','CALL') or (op == 'JZ') == equal: pc = labels[a]
        elif op == 'PUSH': stack.append(read(a))
        elif op == 'POP': data[k] = stack.pop()
        elif op == 'INC': data[k] += 1
        elif op == 'DEC': data[k] -= 1
        elif op == 'ADD': data[k] += read(args[1])
        elif op == 'SUB': data[k] -= read(args[1])
        elif op == 'AND': data[k] &= read(args[1])
        elif op == 'MUL': data['A'] *= read(a)
        elif op == 'DIV': data['A'] //= read(a)
        else: raise ValueError(op)
    raise TimeoutError(path)


def early_practice():
    # HW1-style byte exercise using the archived conversion loop.
    for n in range(256):
        data = simulate(3, 4, numtoconvert=n)
        assert bytes(data[i] for i in range(232, 240)).decode() == f"{n:08b}"
    # HW2-style control flow exercise using iterative and recursive sums.
    for n in range(1, 23):
        total = n * (n + 1) // 2
        assert simulate(3, 2, x=1, y=n)["z"] == total
        assert simulate(4, 4, input_value=n)["result_value"] == total
    print("HW1 and HW2 supplemental practice passed")


def check():
    early_practice()
    assert simulate(3,1)['z'] == 81 and simulate(3,1,y=0)['z'] == 1
    assert simulate(3,2)['z'] == 108 and simulate(3,2,y=10)['z'] == 10
    for q, expected in [(3,b'elppA'),(4,b'01001011')]:
        out = simulate(3,q)
        assert bytes(out[i] for i in range(232,232+len(expected))) == expected
    for n in range(256):
        assert simulate(4,1,input_value=n)[232] == 48+n%2
        assert simulate(4,2,input_value=n)[232] == 48+(n%3 == 0)
    for n in range(23):
        assert simulate(4,4,input_value=n)['result_value'] == n*(n+1)//2
    with tempfile.TemporaryDirectory() as tmp:
        def run(*args, text=''):
            return subprocess.run(args, cwd=tmp, input=text, capture_output=True,
                                  timeout=30, text=True, check=True)
        run('javac','-d',tmp,ROOT/'Check.java',ROOT/'practice/Practice.java',*ROOT.glob('student_homework*/*.java'))
        run('java','-ea','Check')
        # Check the two display formats without relying on elapsed time values.
        powers = [base**i for base in (2, 5) for i in range(21) for _ in range(3)]
        verbose = run('java','exponentTimings').stdout
        results, timings = verbose.split('Time in Nanoseconds of 9^x')
        assert [int(x) for x in results.splitlines() if x.isdigit()] == powers
        assert sum(x.isdigit() for x in timings.splitlines()) == 45
        table = run('java','exponentTimings1').stdout
        rows = [list(map(int, re.findall(r'\d+', row)))
                for row in table.splitlines() if '^(' in row]
        assert rows[:42] == [[base, i] + [base**i]*3 for base in (2, 5) for i in range(21)]
        assert [row[:2] for row in rows[42:]] == [[9, 2**i] for i in range(15)]
        assert all(len(row) == 5 for row in rows)
        for name in ('bubbleSort', 'insertionSort', 'mergeSort', 'quicksort', 'heapSort'):
            quick = name in ('bubbleSort', 'insertionSort')
            output = run('java', name, *(['--quick'] if quick else [])).stdout
            sizes = [2**i for i in range(3, 11 if quick else 18)]
            assert re.findall(r'^Test size: (\d+)$', output, re.M) == list(map(str, sizes)), name
            assert output.count('Tests Passed: 10\n') == len(sizes), name
        print(run('java','-Xss512k','-ea','Practice').stdout, end='')
        traversals = run('java','BSTTester').stdout.splitlines()
        start = traversals.index("Tree After Insert of 12")
        assert [line.strip() for line in traversals[start+1:start+7]] == [
            "Inorder:", "N 1 N 4 N 5 N 6 N 8 N 10 N 12 N",
            "Preorder:", "6 4 1 N N 5 N N 10 8 N N 12 N N",
            "Postorder:", "N N 1 N N 5 4 N N 8 N N 12 10 6",
        ]
        run('java','queueTests')
        assert run('java','lsearch',text='n\nn\nn\ny\nn\ny\n').stdout.endswith('You typed:\na\n')
        assert run('java','lsearch').stdout.endswith('You typed:\n\n')
        alphabet = " !.abcdefghijklmnopqrstuvwxyz"
        linear = run("java", "lsearch", text="n\n"*5 + "y\nn\ny\n").stdout
        assert linear.count("Are you thinking") == 8 and linear.endswith("You typed:\nc\n")
        symbols = alphabet.replace("!", "")
        answers = "".join("n\n"*alphabet.index(c) + "y\n" for c in symbols)
        retry = run("java", "lsearch", text="invalid\n\n" + answers + "n\ny\n").stdout
        assert retry.count("Please enter y or n.") == 2
        assert retry.endswith(f"You typed:\n{symbols}\n")
        replies = ["invalid"]
        for symbol in alphabet:
            before = len(replies)
            choices = alphabet
            while len(choices) > 1:
                split = (len(choices) + 1) // 2
                left = symbol in choices[:split]
                replies.append("y" if left else "n")
                choices = choices[:split] if left else choices[split:]
            replies.append("y")
            assert len(replies) - before == (5 if symbol in "lsz" else 6)
        binary = run("java", "bsearch", text="\n".join(replies + ["!"]))
        assert binary.stdout.count("Is your letter") == len(replies) + 1
        assert binary.stdout.endswith(f"You typed:\n{alphabet}\n")
        for stop in ["", "!\n"]:
            partial = run("java", "bsearch", text="n\n"*4 + "y\n"*6 + stop)
            assert partial.stdout.endswith("You typed:\nz\n")
        assert run('java','Josephus',text='5\n2\n').stdout.strip().endswith('1 3 0 4 2')
        empty = run('java','Josephus',text='0\n2\n')
        assert not empty.stderr and empty.stdout.strip().endswith('Order Eliminated:')
        for text, reason in [('', 'integer'), ('five\n2\n', 'integer'),
                             ('-2\n3\n', 'nonnegative'), ('5\n', 'integer'),
                             ('5\nabc\n', 'integer'), ('5\n0\n', 'positive'),
                             ('5\n-1\n', 'positive')]:
            invalid = run('java', 'Josephus', text=text)
            assert reason in invalid.stderr and 'Order Eliminated' not in invalid.stdout
    print('Assembly model and Java checks passed')


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('Run without -O to enable assertions')
    check()
