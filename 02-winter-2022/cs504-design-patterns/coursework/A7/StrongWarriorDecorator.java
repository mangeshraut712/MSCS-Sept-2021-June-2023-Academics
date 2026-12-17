
public class StrongWarriorDecorator extends WarriorDecorator {

	StrongWarriorDecorator(Warrior warrior) {
		super(warrior);
		this.warrior.attack *= 2;
	}

}
