# CS 501 · Spring 2022

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

From Academics, run `./run-coursework --course "CS 501"`.

See the [weekly review and test commands](COURSEWORK.md) for all labs, projects and exams.

The weekly Java exercises progress from arithmetic and binary conversion to classes, random simulations and linked lists. Compile each lab separately with JDK 17 or later. Run these examples from this course directory in a POSIX shell.

## Check the dice simulation

```sh
out=$(mktemp -d)
javac -d "$out" Week6/6_student_lab6/*.java
java -cp "$out" RandomArrayTester
```

Each of three trials prints 100 values and their mean. In the last trial, add up the stars across rows 2 through 12. Each two-dice roll contributes exactly one star. The exact distribution changes between runs.

## Try the hotel project

[Project 2 instructions](Project2Final/Project2/README.txt) describe the menu. The application reads and writes a serialized file named `backup` in its working directory. Start in a fresh temporary directory with fictional guest details.

```sh
out=$(mktemp -d)
javac -d "$out" Project2Final/Project2/*.java
(cd "$out" && java HotelTester)
```

Choose 2 then 1 to check luxury double room availability, or 6 to exit. Repeat the last command with the same directory to reload the saved state.

## Combined hotel and carwash

The packaged simulation now uses the adjacent Carwash helper and statistics sources, with package declarations added. A single scanner serves both menus. Enter 0 at the carwash welcome screen to return.

```sh
out=$(mktemp -d)
src=Project2Final/Project2Final/AdvancedHotelSimulation/advancedhotelsimulation
javac -d "$out" "$src"/*.java "$src"/*/*.java
(cd "$out" && printf '1\n6\n2\n0\n3\n' | java AdvancedHotelSimulation)
```

This opens and exits both services. Keep the two hotel versions in different working directories since their saved classes belong to different packages.

## Week 5 truck exercise

The [meeting worksheet](Week5/Week5Meet_Template.docx) provides the Fuelable interface, two 50-gallon tanks, loading rule and example output. Truck and Pallet are reconstructions. The examples identify the constructor arguments as driver, range, capacity, weight and fuel. The worksheet requires spare capacity after loading. Duplicate loads return false, and unloading an absent pallet returns null.

```sh
out=$(mktemp -d)
javac -d "$out" Week5/Week5Meet/*.java
java -cp "$out" TruckTester
```

## Verification and archive notes

- Ran sample inputs for Java entry points in Weeks 1–9 and the midterm, including a list without board games. Week 0 has no Java source. Checked truck capacity, unloading and tank limits, dice histograms, repeated temperature endpoints, and the final Contact constructor and name updates. Contact displays first name then last name.
- Compared both custom power functions against BigInteger.pow for base 3 and exponents 0–19 in both timing exercises. No full timing study was repeated.
- Run `python3 Project2Final/check_flows.py` with a JDK to repeat the [hotel and carwash checks](Project2Final/check_flows.py). The script compiles fresh classes in temporary directories. It books all four room categories, adds meals, reloads saved reservations, rejects duplicate bookings and invalid orders, cancels then completes checkout, and verifies the rooms are available after restarting. Room previews and bills use the same base rate pending a defined peak-season policy.
- All three carwash builds passed fictional registration, login, deluxe purchase, receipt, insufficient funds, balance checks, top-up and logout. The bundled fictional administrator account was used to compare the sales preview and printed rows in both versions. Printing means console output. No external payment, printer or messaging service was used.
- The combined demo prompts for redemption after checkout. Redeeming 100 points now makes the same customer’s next wash free. The checks cover a rejected early redemption, ten paid washes, logout and login, a zero-price receipt and sales record, and a return to normal pricing. Carwash accounts and rewards last only for the running Java process.
- The [default-package project](Project2Final/Project2Final/Project2/) was reconstructed from the packaged implementation. Four empty Java files and a Food stub were filled in, missing support classes restored and the scanner and nonfinite-amount checks aligned. The archived binaries do not establish exact original source text. The two Week 1 Word files beginning with `~$` are lock files. The original class files are archived and may differ from these sources.

To launch the restored copy with a fresh working directory, run the following from CS 501.

```sh
out=$(mktemp -d)
javac -cp "$out" -d "$out" Project2Final/Project2Final/Project2/*.java Project2Final/Project2Final/Carwash/*.java &&
(cd "$out" && java -cp "$out" AdvancedHotelSimulation)
```
