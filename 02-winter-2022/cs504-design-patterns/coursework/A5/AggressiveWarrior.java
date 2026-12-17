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

}