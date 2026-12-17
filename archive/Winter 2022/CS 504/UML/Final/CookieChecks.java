public class CookieChecks {
    public static void main(String[] args) {
        Calculate order = new Calculate(0);
        order.base = 1;
        order.content = 0.50;
        CookieContext context = new CookieContext();
        CookieTotal total = new CookieTotal(context);
        assert context.current() instanceof WaitingForDeposit;
        Deposit shortfall = new Deposit(1.49);
        assert total.totalBill(order, shortfall) == shortfall;
        assert context.current() instanceof CurrencyRefund;
        assert total.totalBill(order, new Deposit(1.50)) == order;
        assert context.current() instanceof CookieDistributed;
        assert context.getCookieState().size() == 2;
        try {
            new Deposit(0.005);
            throw new AssertionError("Fractional cent accepted");
        } catch (IllegalArgumentException expected) { }
        CookieVendingMachine machine = new CookieVendingMachine();
        String orderText = "regular\nraisins\ncircle\n";
        ScannerWrapper input = new ScannerWrapper(new java.util.Scanner(
            orderText + "0,0,0,0,1,0\n" + orderText + "0,0,0,2,1,0\n" +
            orderText + "0,0,0,0,2,0\n"));
        for (int i = 0; i < 3; i++)
            machine.start(input, SystemWrapper.getInstance());
        assert machine.machine().size() == 2;
        machine.machine().clear();
        assert machine.exportSales("\t").lines().count() == 2;
        assert machine.exportSales("\t").lines().allMatch(s -> s.split("\t").length == 3);
        assert machine.exportSales("a").lines().allMatch(
            row -> row.equals("\"regular\"a\"raisins\"aCircle"));
        for (String invalid : new String[]{"-1,0,0,0,2,0", "0,0", "0,0,0,0,2,0,", "0,0,0,0,0,99999999"}) {
            try {
                machine.start(new ScannerWrapper(new java.util.Scanner(orderText + invalid)),
                              SystemWrapper.getInstance());
                throw new AssertionError("Accepted " + invalid);
            } catch (IllegalArgumentException expected) {}
            assert machine.machine().size() == 2;
        }
        System.out.println("Cookie checks passed");
    }
}
