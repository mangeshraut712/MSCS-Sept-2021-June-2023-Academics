"""Compile fresh classes and exercise hotel and carwash menus using fictional data."""
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
COMBINED = ROOT / "Project2Final/AdvancedHotelSimulation/advancedhotelsimulation"


def check(combined, restored=False):
    with TemporaryDirectory() as temp:
        work = Path(temp)
        sources = (list(COMBINED.rglob("*.java")) if combined else
                   list((ROOT / "Project2").glob("*.java")) + list((ROOT / "Carwash").glob("*.java")))
        if restored:
            assert combined
            sources = [file for d in ("Project2", "Carwash")
                       for file in (ROOT / "Project2Final" / d).glob("*.java")]
        subprocess.run(["javac", "-cp", temp, "-d", temp, *sources], cwd=temp, check=True, timeout=30)

        def run(menu, *answers):
            entry = "HotelTester" if menu == 1 else "Main"
            if combined:
                entry = "AdvancedHotelSimulation"
                answers = (menu, *answers, 3)
            result = subprocess.run(
                ["java", "-cp", temp, entry], input="".join(f"{x}\n" for x in answers),
                capture_output=True, text=True, check=True, timeout=10, cwd=temp)
            assert "Not a valid input" not in result.stdout and "Error in writing" not in result.stdout, result.stdout
            if combined:
                assert "Goodbye!" in result.stdout, result.stdout
            return result.stdout

        # A separate JVM per session ensures the saved backup is really read.
        for kind, room, capacity, charge in [(1, 1, 10, 4000), (2, 30, 20, 3000),
                                              (3, 31, 10, 2000), (4, 60, 20, 1000)]:
            guest = ["Demo", "000", "X", "demo@example.invalid"]
            if kind < 3:
                guest += ["Guest", "001", "X", "guest@example.invalid"]
            booked = run(1, 1, kind, "y", 3, kind, room, *guest, "y", 4, room, 2, 2, "n", "n")
            assert "Room Booked" in booked and (work / "backup").stat().st_size, booked
            assert f"Charge per day:{charge}" in booked.replace(": ", ":"), booked
            reload = run(1, 2, kind, "y", 3, kind, room, "y", 5, room, "n", "n")
            assert f"available : {capacity - 1}" in reload, reload
            assert "Invalid Option" in reload and "Room used by Demo" in reload, reload
            rejected = run(1, 4, room, 5, 1, "y", 4, room, 1, -2, "n")
            assert rejected.count("Invalid food order") == 2, rejected
            bill = run(1, 5, room, "y", "n")
            assert "Pasta" in bill and f"Total Amount- {charge + 30}.0" in bill, bill
            cleared = run(1, 2, kind, "y", 5, room, "n")
            assert f"available : {capacity}" in cleared and "Empty Already" in cleared, cleared

        # Deluxe is independent of time-of-day discounts. Try an unaffordable second wash.
        loyalty = ["n"] if combined else []
        output = run(2, 1, "Demo", "test55", "000", "demo-only", "NaN", 200,
                     2, "TEST55", "demo-only", 1, 3, 3, *loyalty, "y", 1, 3, 3,
                     1, 2, 50, 1, 0, 0)
        for expected in ["Successfully registered", "Balance: 200.0dkk", "Your Receipt",
                         "wash: De Luxe |price: 120.0", "Insufficient funds",
                         "Balance: 130.0dkk", "Successfully logged out"]:
            assert expected in output, output
        assert output.count("Balance: 80.0dkk") == 2, output
        if combined:
            assert output.count("earned 10 loyalty points") == 1, output
        # The bundled admin is explicitly a dummy user from Main.populateData.
        # Run inside one local JVM so the report includes the fictional sales.
        sample_admin = [2, "SM7771", "9999"]
        if combined:
            purchases = []
            for n in range(1, 11):
                purchases.extend([3, 3, "y" if n in (1, 10) else "n", "n"])
            # Logout and re-enter to test that the reward belongs to this customer.
            sales = run(2, *sample_admin, *purchases, 1, 0, *sample_admin,
                        3, 3, "n", "y", 1, 3, 3, "n", "n", 1, 4, "y", 0, 0)
            assert "You need at least 100 loyalty points" in sales
            assert sales.count("redeemed 100 loyalty points") == 1
            assert sales.count("Balance: 800.0dkk") == 2, "Reward charged the customer"
            assert "Balance: 680.0dkk" in sales, "Reward should be single-use"
            assert "wash: De Luxe |price: 0.0" in sales.split("=== Statistics ===")[0]
        else:
            sales = run(2, *sample_admin, 3, 3, "n", 4, "y", 0, 0)
        preview, printed = sales.split("=== Statistics ===")[1].split("==== Printing Statistics ====")
        rows = [line for line in preview.splitlines() if line.startswith("Date: ")]
        assert len(rows) == (13 if combined else 2)
        assert sum("wash: De Luxe |price: 120.0" in row for row in rows) == (11 if combined else 1)
        assert sum("wash: De Luxe |price: 0.0" in row for row in rows) == int(combined)
        assert [line for line in printed.splitlines() if line.startswith("Date: ")] == rows, "Empty printout"
        print("Restored" if restored else "Combined" if combined else "Standalone", "hotel and carwash checks passed")


if __name__ == "__main__":
    check(False)
    check(True)
    check(True, restored=True)
