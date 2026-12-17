// Reconstructed from the Week 5 meeting handout and its sample output.
public class Pallet {
    private static int nextId = 1001;
    private final int id = nextId++;
    private final String origin;
    private final String destination;
    private final int height, width, depth;

    public Pallet() {
        this("NA", "NA", 0, 0, 0);
    }

    public Pallet(String origin, String destination, int height, int width, int depth) {
        if (height < 0 || width < 0 || depth < 0)
            throw new IllegalArgumentException("Negative pallet dimension");
        this.origin = origin;
        this.destination = destination;
        this.height = height;
        this.width = width;
        this.depth = depth;
    }

    public int getID() { return id; }
    public String getOrigin() { return origin; }
    public String getDestination() { return destination; }
    public int getVolume() { return Math.multiplyExact(Math.multiplyExact(height, width), depth); }
    public String getDimensions() { return "H: " + height + " W: " + width + " D: " + depth; }

    @Override
    public String toString() {
        return "PalletID: " + id + "\nOrigin: " + origin + "\nDestination: " + destination
                + "\nDim: " + getDimensions();
    }
}
