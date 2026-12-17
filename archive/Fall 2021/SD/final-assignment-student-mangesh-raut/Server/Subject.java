import java.util.ArrayList;
import java.util.List;

public class Subject {
    protected List<Observer> observers = new ArrayList<>();

    public void attach(Observer observer) {
        observers.add(observer);
    }

    protected void notifyAllObservers(String message) {
        for (Observer observer : new ArrayList<>(observers)) {
            observer.update(message);
        }
    }
}