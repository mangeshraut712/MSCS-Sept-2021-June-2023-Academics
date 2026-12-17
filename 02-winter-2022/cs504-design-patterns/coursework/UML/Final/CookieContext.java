import java.util.ArrayList;

public final class CookieContext {
    private final ArrayList<CookieState> states = new ArrayList<>();

    public CookieContext() {
        transition(new WaitingForDeposit());
    }

    void transition(CookieState next) {
        if (next instanceof WaitingForDeposit) states.clear();
        states.add(next);
    }

    public CookieState current() {
        return states.get(states.size() - 1);
    }

    public ArrayList<CookieState> getCookieState() {
        return new ArrayList<>(states);
    }
}
