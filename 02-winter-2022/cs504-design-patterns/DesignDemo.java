public class DesignDemo {
    public static void main(String[] args) {

        Warrior a = new AggressiveWarrior.Builder(2).build();
        Warrior b = new DefensiveWarrior.Builder(2).build();
        assert a.getAttack()==3 && a.getDefense()==2;
        assert b.getAttack()==2 && b.getDefense()==3;
        try { new DefensiveWarrior.Builder(0).build(); throw new AssertionError(); }
        catch (IllegalStateException expected) {}
        for (Warrior.Builder builder : new Warrior.Builder[] {
                new AggressiveWarrior.Builder(1), new DefensiveWarrior.Builder(1)}) {
            Warrior first = builder.attack(8).defense(7).build();
            Warrior second = builder.attack(4).build();
            assert first != second && first.getAttack()==8 && second.getAttack()==4;
            assert first.getClass()==second.getClass() && second.getDefense()==7;
            try { builder.defense(-1).build(); throw new AssertionError(); }
            catch (IllegalStateException expected) {}
            assert first.getDefense()==7 && second.getDefense()==7;
        }

        assert a.calculateAttack()==7 && b.calculateDefense()==7;
        assert a.calculatePower()==12.5 && b.calculatePower()==12.5;

        Warrior x = new StrongWarriorDecorator(new ArmoredWarriorDecorator(a));
        Warrior y = new ArmoredWarriorDecorator(new StrongWarriorDecorator(b));
        assert x.getLevel()==2 && y.getLevel()==2;
        assert x.getAttack()==6 && x.getDefense()==4 && x.calculatePower()==19;
        assert y.getAttack()==4 && y.getDefense()==6 && y.calculatePower()==19;
        assert a.calculatePower()==12.5 && b.calculatePower()==12.5;

        CombatContext c = new CombatContext();
        Warrior[] winners = {a,b,a,b,b};
        assert c.getCombateState().size()==5;
        for (int i=0;i<5;i++) assert c.getCombateState().get(i).fight(a,b)==winners[i];
        assert new Combat(c).duel(a,b)==b;
        assert new Combat(c).duel(x,b)==x;
        System.out.println("Builder, decorators and five combat strategies passed");
    }
}
