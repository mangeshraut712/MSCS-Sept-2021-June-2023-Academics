"""Compile from source and run CS 501 exercises outside the archive."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
import re
import sys

if not __debug__:
    raise RuntimeError("Run without Python optimization to enable assertions")

root = Path(__file__).resolve().parent


def check(destination, sources, cases):
    folder = Path(destination)
    folder.mkdir(exist_ok=True)
    subprocess.run(["javac", "-d", folder, *sources], check=True, cwd=folder)
    for name, data, marker in cases:
        result = subprocess.run(["java", "-Duser.language=en", "-Duser.country=US", "-ea", "-cp", ".", name], input=data,
                                text=True, capture_output=True, cwd=folder, timeout=15)
        assert result.returncode == 0 and result.stdout and marker in result.stdout, (
            name, result.stderr, result.stdout[-400:])
        if name == "Identity":
            assert re.search(r"UserId: at[1-9]\d{2}$", result.stdout)
        if name == "CreateDoublyLinkedList":
            ordered = result.stdout.split("Sorted list:")[1].strip().splitlines()[:5]
            assert ordered == sorted(["Lake Sky", "Ash Robin", "Oak Avery",
                                      "Brook Sage", "Dune Kit"])
            for i, student in enumerate(ordered):
                prev = "NULL" if i == 0 else "Name:" + ordered[i-1]
                following = "NULL" if i == 4 else "Name:" + ordered[i+1]
                block = (f"Front of current Student {prev if i else 'is NULL'}\n"
                         f"Back of current Student {following if i < 4 else 'is NULL'}\n"
                         f"Current Student Name:{student}")
                assert block in result.stdout
        if name == "BinaryToDec":
            match = re.search(r"conversion of (\d+) = ([01]+)$", result.stdout)
            assert match and int(match[1]) == int(match[2], 2)
        if data == "dice" or name == "RandomArrayTester":
            lines = iter(result.stdout.splitlines())
            for label, low, high in [("first", 0, 1), ("second", 1, 6), ("third", 2, 12)]:
                values = [int(next(lines)) for _ in range(100)]
                assert all(low <= n <= high for n in values)
                assert next(lines) == f"Average of {label} array: {sum(values)/100:.2f}"
                if label == "third" or (label == "second" and data == "dice"):
                    for n in range(low, high + 1):
                        assert next(lines) == f"{n}: " + "*" * values.count(n)
            assert next(lines, None) is None
        if data == "quiz":
            assert re.fullmatch(r"Convert decimal [1-9]\d* to binary\.\nConvert binary 1[01]* to decimal\.\n", result.stdout)
        if data.startswith("recipe") and "Egg" in data:
            assert "2 Egg (protein, 150.0 calories)\n1 cup Rice (carb, 201.0 calories)" in result.stdout
            filtered = result.stdout.split("Ingredients with type protein")[-1]
            assert "Egg" in filtered and "Rice" not in filtered
        print(name + (" " + data.split()[0] if name == "LabPractice" else ""), "passed")


with TemporaryDirectory() as tmp:
    work = Path(tmp)
    check(work / "weeks", [*root.glob("Week*/*/*.java"), root / "practice/LabPractice.java"], [
        ("LabPractice", "quiz", "Convert binary"),
        ("LabPractice", "recipe\nEgg\nprotein\n2\n150\nRice\ncarb\n1 cup\n201\nDONE\n2\nprotein\n",
         "Total calories 351.0\nCalories per serving 175.5"),
        ("LabPractice", "recipe\nDONE\n0\n", "Servings must be positive"),
        ("LabPractice", "recipe\nTofu\n Protein \n1 cup\n180\nDONE\n2\nPROTEIN\n",
         "Ingredients with type protein\n1 cup Tofu (protein, 180.0 calories)"),
        ("LabPractice", "recipe\nRice\ncarb\n1\n1e308\nBread\ncarb\n1\n1e308\nDONE\n2\ncarb\n",
         "Input error: Total calories out of range"),
        ("LabPractice", "recipe\n   \n", "Input error: Missing ingredient name"),
        ("LabPractice", "temperatures 2 -2147483648 2147483647 0 2", "Range 4294967295 Average -0.5\nSpan average -0.5"),
        ("LabPractice", "inventory", "Due soon [Milk, Yogurt]\nSurplus [Paper Towels, Doritos]"),
        ("LabPractice", "dice", "Average of third"),
        ("LabPractice", "music", "Boom!\nStrum!\nStrings!\nTudum!"),
        ("LabPractice", "temperatures 4 2 -1 3 4 1 3", "Min -1 Max 4 Range 5 Average 2.0\nSpan average 1.0"),
        ("LabPractice", "temperatures 4 2 -1 3 4 2 5", "Input error: Invalid span"),
        ("LabPractice", "drill", "null <- Sam Ali -> Alex Lee\nSam Ali <- Alex Lee -> Jo Lee\nAlex Lee <- Jo Lee -> Bo Yu\nJo Lee <- Bo Yu -> null"),
        ("Meeting6", "", "22A 22B 22C 22D 22E 22F"),
        ("Meeting7", "", "Van fleet cargo 1/1"),
        ("Meeting8", "", "Binary IntSummaryStatistics"),
        ("Meeting9", "", "Queue and history passed"),
        ("Paint", "10 41", "Gallon = 1 Quarts = 1"),
        ("Calorie", "100 2 100 1", "Minutes =21"),
        ("Identity", "Alice\nTester\n", ""),
        ("TestScoreStatistics", "50 70 90", "Average: 70.0\nMin: 50.0\nMax: 90.0\nRange: 40.0"),
        ("TestScoreStatistics", "90 50 20", "Average: 53.333333333333336\nMin: 20.0\nMax: 90.0\nRange: 70.0"),
        ("TestScoreStatistics", "82.5 82.5 82.5", "Average: 82.5\nMin: 82.5\nMax: 82.5\nRange: 0.0"),
        ("PaintTakeTwo", "10 10 20 20", "Area:400"),
        ("BinaryToDec", "", "Decimal to binary"),
        ("BinarytoDecimalScanner", "1\n1010\n", "10 is your Decimal"),
        ("BinarytoDecimalScanner", "2\n10\n", "1010 is your Binary"),
        ("Driver", "Egg\nprotein\n1\n80\nDONE\nprotein\n", "Egg"),
        ("TruckTester", "", ""), ("BodegaTester", "", ""),
        ("RandomArrayTester", "", ""), ("SoundTesting", "", "Boom!\nStrum!\nStrings!\nTudum!"),
        ("Currency", "", "Indian Currency coins"),
        ("Temp", "4 2 -1 3 4 2 4", "Average is 2.0"),
        ("Temp", "5 4 1 2 4 2 2 4", "2\n2\n4\n4\nMinimum value is 2\nMaximum value is 4\nRange is 2\nAverage is 3.0"),
        ("Temp", "3 1 2 3 3 1", "Choose existing temperatures in ascending order."),
        ("CreateDoublyLinkedList", "", "Sorted list")])
    check(work / "midterm", root.glob("midterm/*.java"), [
        ("Driver", "Tag\nOutdoor\n3\nY\nChess\nbOaRd\n2\nN\n", "Game[Name: Chess, Type: bOaRd, NumberOfPlayersRequired: 2]"),
        ("Driver", "Tag\nOutdoor\n3\nN\n", "No board games")])
    check(work / "early", [root / "project1/early/exponentTimings.java"], [("exponentTimings", "", "1048576")])
    check(work / "project", root.glob("project1/*.java"), [("ExponentTimings", "2 10", "1024")])
    assert "1024" in (work / "project/ExponentResults.txt").read_text()
    test = work / "Check.java"
    test.write_text("""
class Check {
    public static void main(String[] args) {
        Digital d = new Digital("Lee","Alex","a@example.org","123",4,"Main","City","PA","US","00000");
        assert d.getContact().getName().equals("Alex Lee");
        assert d.getContact().getStars() == 4;
        assert d.getContact().getEmail().equals("a@example.org");
        assert d.getStreet().equals("Main");
        assert d.getContact().getPhone().equals("123");
        assert d.getCity().equals("City") && d.getRegion().equals("PA");
        assert d.getPostalcode().equals("00000") && d.toString().contains("Country : US");
        Contact c = new Contact("Lee", "Alex");
        c.setFirstName("Sam");
        c.setLastName("Ali");
        assert c.getName().equals("Sam Ali");
        c.setFullName("Wu", "Jo");
        assert c.getName().equals("Jo Wu");
        c.setPhone("555");
        c.setEmail("jo@example.org");
        c.setStars(3);
        assert c.getPhone().equals("555") && c.getEmail().equals("jo@example.org") && c.getStars() == 3;
        Physical p = new Physical("A","B","C","D","E");
        assert p.getContact().getName().isEmpty();
        System.out.println("OK");
    }
}""")
    check(work / "final", [test, *root.glob("final/*.java")], [("Check", "", "OK")])
    check(work / "services", (root / "project2").rglob("*.java"), [
        ("AdvancedHotelSimulation", "1 2 1 1 2 6 2 0 1 3 3 6 3", "Total 1030"),
        ("AdvancedHotelSimulation", "1 1 1 6 3", "Room occupied"),
        ("AdvancedHotelSimulation", "2 2 0 3", "Insufficient funds"),
        ("AdvancedHotelSimulation", "2 3 0 3", "Need 100 points"),
        ("AdvancedHotelSimulation", "2 " + "1 2 " * 10 + "0 2 3 0 3", "Free wash\nBalance 0 points 0"),
    ])
    for script in [root / "Week0/practice.py", root / "check_archived_powers.py"]:
        subprocess.run([sys.executable, script, "--check"], cwd=work, check=True, timeout=45)
