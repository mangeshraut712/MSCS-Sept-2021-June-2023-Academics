public abstract class Cookie {
	double base;
	double content;
	double shape;
	double cookieTotal;

	Cookie(double cookieTotal) {
		this.cookieTotal = cookieTotal;
	}

	double getBase() {
		return base;
	}

	double getContent() {
		return content;
	}

	double getShape() {
		return shape;
	}

	abstract double calculateBaseValue();

	abstract double calculateContentValue();

	abstract double calculateShapeValue();

	double calculateTotal() {
		return (calculateBaseValue()) + (calculateContentValue()) + calculateShapeValue();
	}

    public static class Builder {
        private final Calculate cookie = new Calculate(0);

        public Builder base(Double base) {
            cookie.base = base;
            return this;
        }

        public Builder content(Double content) {
            cookie.content = content;
            return this;
        }

        public Builder shape(Double shape) {
            cookie.shape = shape;
            return this;
        }

        public Cookie build() {
            if (cookie.base <= 0 || cookie.content <= 0 || cookie.shape < 0
                    || !Double.isFinite(cookie.calculateTotal()))
                throw new IllegalStateException("Invalid cookie price");
            Calculate result = new Calculate(cookie.calculateTotal());
            result.base = cookie.base;
            result.content = cookie.content;
            result.shape = cookie.shape;
            return result;
        }
    }
}
