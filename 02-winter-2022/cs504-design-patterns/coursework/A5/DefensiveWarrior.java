public class DefensiveWarrior extends Warrior {

	private DefensiveWarrior(int level) {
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
}