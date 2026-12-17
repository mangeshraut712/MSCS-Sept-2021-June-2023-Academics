public class DefensiveWarrior extends Warrior {

	DefensiveWarrior(int level) {
		super(level);
	}

	static class Builder extends Warrior.Builder {
		public Builder(int level) {
			super(level, 2, 3);
		}

		@Override
		protected Warrior create(int level) {
			return new DefensiveWarrior(level);
		}
	}

	@Override
	Warrior copy() {
		return new Builder(level).attack(attack).defense(defense).build();
	}

	@Override
	int calculateAttack() {
		return attack + level;
	}

	@Override
	int calculateDefense() {
		return defense + (2 * level);
	}

	@Override
	double calculateBoost() {
		return Double.valueOf(defense) / Double.valueOf(2);
	}
}
