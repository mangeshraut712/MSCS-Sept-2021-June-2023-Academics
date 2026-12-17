public class CookieDistributed implements CookieState {
    @Override
    public Cookie orderedCookieDetails(Cookie order, Cookie payment) {
        return order;
    }
}
