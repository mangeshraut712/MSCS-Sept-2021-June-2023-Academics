/** Shared A7/A8 fixture for operand order and negative leaves. */
class TreeCheck {
    static int value(Component tree) {
        if (tree instanceof Number) return ((Number) tree).getValue();
        if (tree instanceof Addition) {
            Addition plus = (Addition) tree;
            return value(plus.getLeft()) + value(plus.getRight());
        }
        Subtraction minus = (Subtraction) tree;
        return value(minus.getLeft()) - value(minus.getRight());
    }

    public static void main(String[] args) throws Exception {
        for (int n = -10; n <= 10; n++) {
            Component tree = new Subtraction(new Number(n),
                new Addition(new Number(-4), new Subtraction(new Number(3), new Number(n))));
            assert value(tree) == 2*n + 1;
            if (args[0].equals("8")) {
                Class<?> visitor = Class.forName("Visitor");
                Object calculator = Class.forName("CalculatorVisitor").getConstructor().newInstance();
                assert tree.getClass().getMethod("accept", visitor).invoke(tree, calculator)
                    .equals(value(tree));
            }
        }
    }
}
