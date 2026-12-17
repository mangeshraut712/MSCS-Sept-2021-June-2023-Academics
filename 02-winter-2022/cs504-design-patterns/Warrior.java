public abstract class Warrior {
	int level;
	int attack;
	int defense;

	Warrior(int level) {
		this.level = level;
	}

	int getLevel() {
		return level;
	}

	int getAttack() {
		return attack;
	}

	int getDefense() {
		return defense;
	}

	abstract Warrior copy();

	abstract int calculateAttack();

	abstract int calculateDefense();

	abstract double calculateBoost();

	double calculatePower() {
		return Double.valueOf(calculateAttack()) + Double.valueOf(calculateDefense()) + calculateBoost();
	}

	public static abstract class Builder {
		private final int level;
		private int attack;
		private int defense;

		protected Builder(int level, int attack, int defense) {
			this.level = level;
			this.attack = attack;
			this.defense = defense;
		}

		protected abstract Warrior create(int level);

		public Builder attack(int attack) {
			this.attack = attack;
			return this;
		}

		public Builder defense(int defense) {
			this.defense = defense;
			return this;
		}

		private void validate(Warrior warrior) {
			String levelMessage = "";
			String attackMessage = "";
			String defenseMessage = "";
			if (warrior.level <= 0) {
				levelMessage = "Level must be greater than 0. ";
			}
			if (warrior.attack <= 0) {
				attackMessage = "Attack must be greater than 0. ";
			}
			if (warrior.defense <= 0) {
				defenseMessage = "Defense must be greater than 0. ";
			}
			if (warrior.level <= 0 || warrior.attack <= 0 || warrior.defense <= 0) {
				throw new IllegalStateException(levelMessage + attackMessage + defenseMessage);
			}

		}

		public Warrior build() {
			Warrior warrior = create(level);
			warrior.attack = attack;
			warrior.defense = defense;
			validate(warrior);
			return warrior;
		}

	}
}
