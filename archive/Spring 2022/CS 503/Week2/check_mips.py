"""Run from Week2 with python3 check_mips.py /path/to/Mars4_5.jar."""
from pathlib import Path
import subprocess
import sys


def check(source, values, expected):
    jar = Path(sys.argv[1]).resolve()
    result = subprocess.run(
        ["java", "-Djava.awt.headless=true", "-jar", str(jar), "nc",
         "ae1", "se1", "400000", str(source)],
        input=values, capture_output=True, text=True, check=True,
        cwd=Path(__file__).resolve().parent, timeout=15)
    if result.stdout.strip() != expected:
        raise AssertionError((source, values, result.stdout, result.stderr))


if __name__ == "__main__":
    check("countdown.asm", "", "\n".join(map(str, range(10, -1, -1))))
    check("add.asm", "7\n-2\n", "5\n9")
    check(next(Path(__file__).resolve().parent.glob("*/a.asm")), "", "45")
    for n in (-1, 0, 1, 5, 65535, 65536):
        answer = (f"Sum = {max(n, 0) * (n + 1) // 2}" if n <= 65535
                  else "N must not exceed 65535.")
        check("nsum.asm", f"{n}\n", "Number of integers (N)?  " + answer)
    print("All nine MIPS cases passed.")
