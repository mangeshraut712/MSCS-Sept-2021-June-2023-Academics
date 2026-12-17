// Reconstruction from Week7Meet_Template.docx. Nested types isolate the Week 5 names.
import java.util.*;

public class Meeting7 {
    record Pallet(int id, int height, int width, int depth, String origin, String destination) {}
    interface Fuelable {
        void addFuel(int gallons);
        int getFuel();
    }

    static abstract class Vehicle {
        final int range, capacity;
        final List<Pallet> cargo = new ArrayList<>();
        Vehicle(int range, int capacity) {
            if (range < 0 || capacity < 0) throw new IllegalArgumentException();
            this.range = range;
            this.capacity = capacity;
        }
        boolean load(Pallet pallet) {
            if (cargo.size() >= capacity || cargo.contains(pallet)) return false;
            return cargo.add(Objects.requireNonNull(pallet));
        }
        Pallet unload(Pallet pallet) {
            int index = cargo.indexOf(pallet);
            return index < 0 ? null : cargo.remove(index);
        }
        abstract String operator();
        public String toString() {
            return getClass().getSimpleName() + " " + operator() + " cargo " + cargo.size() + "/" + capacity;
        }
    }
    static abstract class Powered extends Vehicle implements Fuelable {
        private int gallons;
        Powered(int range, int capacity) { super(range, capacity); }
        public int getFuel() { return gallons; }
        public void addFuel(int amount) {
            if (amount < 0) throw new IllegalArgumentException();
            gallons = Math.addExact(gallons, amount);
        }
    }
    static class Boat extends Powered {
        final String captain;
        Boat(String name, int range, int capacity) { super(range, capacity); captain = name; }
        String operator() { return captain; }
        String dock() { return captain + " docked"; }
    }
    static class Truck extends Powered {
        final String driver;
        Truck(String name, int range, int capacity) { super(range, capacity); driver = name; }
        String operator() { return driver; }
    }
    static class Van extends Vehicle {
        Van(int range, int capacity) { super(range, capacity); }
        String operator() { return "fleet"; }
    }

    record Attraction(String name, String location, String time, int peopleCount) {}
    record Shop(Attraction attraction, String productType, List<String> saleItems) {}

    public static void main(String[] args) {
        Vehicle[] fleet = {new Truck("Mangesh",50,100), new Truck("Akshay",30,500),
            new Boat("Dayo",200,10), new Boat("Gowtham",250,20), new Van(100,1)};
        Pallet first = new Pallet(1,2,3,4,"A","B"), second = new Pallet(2,2,3,4,"B","C");
        for (Vehicle vehicle : fleet) {
            boolean accepted = vehicle.load(first);
            assert accepted && !vehicle.load(first);
            if (vehicle instanceof Fuelable fuel) {
                fuel.addFuel(10);
                assert fuel.getFuel() == 10;
            } else assert !vehicle.load(second);
            System.out.println(vehicle);
            Pallet removed = vehicle.unload(first);
            assert removed == first && vehicle.unload(first) == null;
        }
        Shop shop = new Shop(new Attraction("Gifts","Gate","12:00",2),"Toys",List.of("Bear"));
        assert shop.attraction().peopleCount() == 2 && shop.saleItems().contains("Bear");
    }
}
