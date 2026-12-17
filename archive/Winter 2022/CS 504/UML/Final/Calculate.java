
public class Calculate extends Cookie {

	Calculate(double cookieTotal) {
		super(cookieTotal);
	}

	@Override
	double calculateBaseValue() {
		return base;
	}

	@Override
	double calculateContentValue() {
		return content;
	}

	@Override
	double calculateShapeValue() {
		return shape;
	}

}
