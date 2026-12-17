import java.util.ArrayList;
import java.util.List;

// The meeting worksheet models two 50-gallon tanks and remaining cargo volume.
public class Truck implements Fuelable {
    private final List<Pallet> cargo = new ArrayList<>();
    private String driver;
    private int range, capacity, tankA, tankB;
    private final int weight;

    public Truck() {
        this("NA", 0, 0, 0, 0);
    }

    public Truck(String driver, int range, int capacity, int weight, int fuel) {
        this.driver = driver;
        this.range = range;
        this.capacity = capacity;
        this.weight = weight;
        addFuel(fuel);
    }

    public String getDriver() { return driver; }
    public void setDriver(String driver) { this.driver = driver; }
    public int getRange() { return range; }
    public void setRange(int range) { this.range = range; }
    public int getCapacity() { return capacity; }
    public void setCapacity(int capacity) { this.capacity = capacity; }
    public int getWeight() { return weight; }

    @Override
    public void addFuel(int gallons) {
        if (gallons < 0) throw new IllegalArgumentException("Negative fuel");
        int first = Math.min(gallons, 50 - tankA);
        tankA += first;
        tankB += Math.min(gallons - first, 50 - tankB);
    }

    @Override
    public int getFuel() { return tankA + tankB; }

    public boolean load(Pallet pallet) {
        // The worksheet requires positive capacity left after loading.
        if (pallet == null || cargo.contains(pallet) || capacity <= pallet.getVolume())
            return false;
        cargo.add(pallet);
        capacity -= pallet.getVolume();
        return true;
    }

    public Pallet unload(Pallet pallet) {
        if (!cargo.remove(pallet)) return null;
        capacity += pallet.getVolume();
        return pallet;
    }
}
