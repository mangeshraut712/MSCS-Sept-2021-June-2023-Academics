public class AggressiveWarrior extends Warrior {

	private AggressiveWarrior(int level) {
		super(level);
	}

	static class Builder extends Warrior.Builder {
		public Builder(int level) {
			super(level, 3, 2);
		}

		@Override
		protected Warrior create(int level) {
			return new AggressiveWarrior(level);
		}
	}

	@Override
	int calculateAttack() {
		return attack + (2 * level);
	}

	@Override
	int calculateDefense() {
		return defense + level;
	}

	@Override
	double calculateBoost() {
		return Double.valueOf(attack) / Double.valueOf(2);
	}

}