/** A payment in whole cents. The constructor receives dollars. */
public final class Deposit extends Cookie implements Currency {
    private final int cents;

    public Deposit(double dollars) {
        super(dollars);
        if (!Double.isFinite(dollars) || dollars < 0)
            throw new IllegalArgumentException("Invalid deposit");
        try {
            cents = java.math.BigDecimal.valueOf(dollars).movePointRight(2).intValueExact();
        } catch (ArithmeticException e) {
            throw new IllegalArgumentException("Expected whole cents in range", e);
        }
    }

    public int currencyAmount() { return cents; }
    public Double getCurrencyDetails() { return cents / 100.0; }
    @Override double calculateTotal() { return getCurrencyDetails(); }
    @Override double calculateBaseValue() { return 0; }
    @Override double calculateContentValue() { return 0; }
    @Override double calculateShapeValue() { return 0; }
}
