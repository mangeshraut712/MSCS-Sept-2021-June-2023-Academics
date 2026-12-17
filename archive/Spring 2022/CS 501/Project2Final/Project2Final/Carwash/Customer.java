// Restored from the packaged AdvancedHotelSimulation copy for this default-package build.
// Added import for WashCard class
public class Customer {

    private String password;
    public boolean isAdmin = false;
    public WashCard washCard;
    private int loyaltyPoints = 0;
    private boolean freeWashPending;

    public boolean useFreeWash() {
        if (!freeWashPending) return false;
        freeWashPending = false;
        return true;
    }

    public Customer (String name, String carPlateNum, String phoneNumber, String password, double balance) {
        this.password = password;

        // create washCard object
        washCard = new WashCard(carPlateNum, balance);
    }
    public Customer (String name, String carPlateNum, String phoneNumber, String password, double balance, boolean admin) {
        this(name, carPlateNum, phoneNumber, password, balance);
        this.isAdmin = admin;
    }

    /* === getters === */
    public String getPassword() {
        return password;
    }

    public void addLoyaltyPoints(int points) {
        this.loyaltyPoints += points;
    }

    public int getLoyaltyPoints() {
        return this.loyaltyPoints;
    }

    public void redeemLoyaltyPoints() {
        if (freeWashPending) {
            System.out.println("Your next wash is already free.");
        } else if (this.loyaltyPoints >= 100) {
            freeWashPending = true;
            System.out.println("Congratulations! You have redeemed 100 loyalty points for a free car wash. Your next wash is free.");
            this.loyaltyPoints -= 100;
        } else {
            System.out.println("You need at least 100 loyalty points to redeem a free car wash.");
        }
    }
}

