"""New midterm exercises that run the compiled Week 3–5 programs."""
import math
from pathlib import Path


def check(run):
    # Independently enumerate the digits to avoid repeating the C division loop.
    expected = [n for n in range(100, 1000) if n == sum(int(c)**3 for c in str(n))]
    actual = list(map(int, run('hw3').split()))
    assert actual == expected
    # A degree-n polynomial has n+1 terms, including the constant.
    for x in (-2, -0.5, 0, 1, 3):
        for n in (0, 1, 2, 8, 24):
            expected = sum(x**k / math.factorial(k) for k in range(n+1))
            result = run('etox', data=f'{x} {n}\n'.encode())
            value = float(result.split(b'=')[-1])
            assert math.isclose(value, expected, rel_tol=0, abs_tol=6e-11)
    run('etox', data=b'incomplete', success=False)
    # Separate file data from terminal input, including bytes NUL and 255.
    Path('first.txt').write_bytes(b'first\x00\xffend\n')
    Path('second file.txt').write_bytes(b'second\n')
    out = run('file', 'first.txt', data=b'second file.txt\n')
    assert b'first\x00\xffend\n' in out and out.endswith(b'second\n')
    run('file', 'first.txt', data=b'', success=False)
    print("Midterm practice passed")
