public class CurrencyRefund implements CookieState {
    @Override
    public Cookie orderedCookieDetails(Cookie order, Cookie payment) {
        return payment;
    }
}
