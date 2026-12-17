
public abstract class CookieShape implements CookieDetails {
	double circle = 0.00;
	double star = 0.25;
	double heart = 0.50;

	public Double setCookieShapeValue() {
		circle = 0.00;
		star = 0.25;
		heart = 0.50;
		return cookieShapeValue();
	}

	public abstract Double cookieShapeValue();
}
