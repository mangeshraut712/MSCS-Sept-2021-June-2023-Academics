public class Coin implements Currency {

	int penny, nickel, dime, quarter;

	public Coin(int penny, int nickel, int dime, int quarter) {
		this.penny = penny;
		this.nickel = nickel;
		this.dime = dime;
		this.quarter = quarter;
	}

	public static int[] coinValue(String coins) {
		String[] numberCoinsInText = coins.split(",", -1);
		int[] result = new int[numberCoinsInText.length];
		for (int index = 0; index < numberCoinsInText.length; index++) {
			result[index] = Integer.parseInt(numberCoinsInText[index].trim());
		}
		return result;
	}

	@Override
	public int currencyAmount() {
		return penny + 5 * nickel + 10 * dime + 25 * quarter;
	}

	@Override
	public Double getCurrencyDetails() {
		return currencyAmount() / 100.0;
	}
}
