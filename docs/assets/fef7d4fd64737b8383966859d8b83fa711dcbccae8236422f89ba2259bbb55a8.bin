"""Compile archived Java and C examples with supplemental support in temporary directories."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory


def extract(source, start, end):
    text = (Path(__file__).resolve().parent / "Handouts" / f"CS_521_{source}_2022.tex").read_text()
    first = text.index(start)
    return text[first:text.index(end, first)].replace("$", "").replace(chr(92)*2, "")


def braces(text):
    """HW3 omits block delimiters. Infer them from indentation."""
    lines = [line.expandtabs(4).rstrip() for line in text.splitlines() if line.strip()]
    result = []
    previous = 0
    for line in lines:
        depth = len(line) - len(line.lstrip())
        if depth > previous:
            result.append("{")
        result.extend("}" for _ in range((previous-depth)//4))
        result.append(line)
        previous = depth
    return "\n".join(result) + "\n" + "}"*(previous//4)


def check(source, main, expected):
    with TemporaryDirectory() as work:
        Path(work, "Example.java").write_text(source)
        run(["javac", "-proc:none", "Example.java"], cwd=work, check=True, timeout=30)
        output = run(["java", "-cp", ".", main], cwd=work, check=True,
                     capture_output=True, text=True, timeout=10).stdout
        if output.split() != expected.split():
            raise AssertionError(output)


def check_corrected():
    with TemporaryDirectory() as work:
        source = Path(__file__).with_name("HeavyHitters.java").resolve()
        run(["javac", "-proc:none", "-d", work, str(source)], cwd=work, check=True, timeout=30)
        cases = [
            ([], []),
            ([1], [1]),
            ([2, 1], [1, 2]),
            ([2, 1, 2, 1], [1, 2]),
            ([1, 1, 2, 3], [1]),
            ([16, 2, 1, 16], [16]),
            ([1, 2, 3, 2, 1], []),
            ([1, 2, 2, 3, 2], [2]),
            ([3, 3, 3], [3]),
        ]
        for values, expected in cases:
            output = run(["java", "-cp", ".", "HeavyHitters", *map(str, values)],
                         cwd=work, check=True, capture_output=True, text=True, timeout=10).stdout
            if output.strip() != str(expected):
                raise AssertionError((values, expected, output))
        print(f"Corrected Java heavy hitters passed {len(cases)} cases")


def check_outer_product():
    """The archived C driver assumes complete, correctly sized arguments."""
    source = extract("Final", "#include <stdio.h>", r'\reference The "make"')
    cases = [
        ([2, -3], [4, 1, 5], [[8, 2, 10], [-12, -3, -15]]),
        ([0.5], [-1.5, 0], [[-0.75, 0]]),
        ([1, 0, 6], [2], [[2], [0], [12]]),
    ]
    with TemporaryDirectory() as work:
        Path(work, "example.c").write_text(source)
        include = Path(__file__).resolve().parent
        run(["cc", "-std=c11", "-Wall", "-Wextra", "-Werror", "-I", str(include),
             "example.c", "-o", "example"], cwd=work, check=True, timeout=30)
        for x, y, expected in cases:
            args = [len(x), *x, len(y), *y]
            output = run(["./example", *map(str, args)], cwd=work, check=True,
                         capture_output=True, text=True, timeout=10).stdout
            rows = [line.split() for line in output.splitlines()]
            if rows != [[f"{v:.2f}" for v in row] for row in expected]:
                raise AssertionError((args, expected, output))
    print(f"Archived C driver with supplemental mat.h passed {len(cases)} cases")


def checks():
    check_outer_product()
    tree = extract("hw3", "class Node", "Running time for this algorithm")
    check(braces(tree), "BinaryTree", "Inorder traversal of the constructed tree is 5 16 17 18 19 20 60 70 85")
    cycle = extract("hw3", "class GFG", "At most")
    header, methods = cycle.split("\n", 1)
    check("import java.util.*;\n" + header + "{\n" + braces(methods) + "}" + """
class Test {
    @SuppressWarnings("unchecked")
    public static void main(String[] args) {
        LinkedList<Integer>[] a = new LinkedList[4];
        for (int i=0; i<4; i++) a[i] = new LinkedList<>();
        a[1].add(2); a[2].add(1); a[2].add(3); a[3].add(2);
        System.out.println(new GFG().isCyclic(4, a));
        a[1].add(3); a[3].add(1);
        System.out.println(new GFG().isCyclic(4, a));
    }
}
""", "Test", "false true")
    graph = extract("hw4", "import java.util", "Output")
    check(graph.replace("The intermediate", "// The intermediate"), "GFG",
          "Shortest Path between0 and 3 is 0 1 3 Shortest Distance between 0 and 3 is 3")
    majority = extract("Final", "class GFG", "Time Complexity:")
    check("import java.util.Arrays;\n" + majority + """
class Test {
    public static void main(String[] args) {
        GFG.main(args);
        try {
            GFG.majorityElement(new int[]{1,1,2,2}, 4);
        } catch (ArrayIndexOutOfBoundsException expected) {
            System.out.println("archived tie failure reproduced");
        }
    }
}
""", "Test", "1 archived tie failure reproduced")
    print("Four archived Java examples checked, including the expected final tie failure")
    check_corrected()


if __name__ == "__main__":
    checks()
