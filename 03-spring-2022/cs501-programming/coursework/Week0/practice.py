"""Offline CS 501 warm-up. Run with --check to test the answer key."""
import sys

def digits(number, alphabet):
    if number < 0 or len(set(alphabet)) != len(alphabet) or len(alphabet) < 2:
        raise ValueError("Use a nonnegative number and distinct digits")
    result = ""
    while number:
        number, digit = divmod(number, len(alphabet))
        result = alphabet[digit] + result
    return result or alphabet[0]

def questions():
    yield "Which loses its stored data on power loss, RAM or SSD?", "RAM"
    yield "Is an operating system hardware or software?", "software"
    yield "Which maps a domain name to IP addresses, DNS or HTTP?", "DNS"
    yield "Which translates Java source to bytecode, javac or java?", "javac"
    yield "Decimal value of binary 101101?", str(int("101101", 2))
    yield "Minimum unsigned bits for 0 through 255?", str((255).bit_length())
    for alphabet in ("01", "01234567", "0123456789ABCDEF", "ABC"):
        yield f"Write 45 with digits {alphabet} in order, first digit means zero.", digits(45, alphabet)

if __name__ == "__main__":
    if sys.argv[1:] == ["--check"]:
        for n in range(256):
            for base in (2, 3, 8, 16):
                assert int(digits(n, "0123456789ABCDEF"[:base]), base) == n
        assert [a for _, a in questions()][4:] == ["45", "8", "101101", "55", "2D", "BCAA"]
        print("1024 conversions and warm-up key passed")
    else:
        score = 0
        for question, answer in questions():
            if input(question + " ").strip().casefold() == answer.casefold():
                score += 1
            else:
                print("Expected", answer)
        print(score, "of", len(list(questions())))
