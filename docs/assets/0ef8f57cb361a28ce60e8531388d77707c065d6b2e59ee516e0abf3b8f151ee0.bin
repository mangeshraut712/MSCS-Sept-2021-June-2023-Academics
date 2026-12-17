public class CookieTotal {
    private final CookieContext context;

    public CookieTotal(CookieContext context) {
        this.context = context;
    }

    /** Returns the order on success or the original payment for a refund. */
    public Cookie totalBill(Cookie order, Cookie payment) {
        long price = Math.round(order.calculateTotal() * 100);
        long paid = Math.round(payment.calculateTotal() * 100);
        if (price <= 0 || paid < 0) throw new IllegalArgumentException("Invalid amount");
        context.transition(new WaitingForDeposit());
        context.transition(paid >= price ? new CookieDistributed() : new CurrencyRefund());
        return context.current().orderedCookieDetails(order, payment);
    }
}
