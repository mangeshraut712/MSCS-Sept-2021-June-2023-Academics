import java.math.BigInteger;

class Powers {
    static BigInteger binary(BigInteger base, int exponent) {
        if (exponent < 0) throw new ArithmeticException("Negative exponent");
        BigInteger product = BigInteger.ONE;
        // product * base^exponent stays equal to the requested power.
        while (exponent != 0) {
            if ((exponent & 1) != 0) product = product.multiply(base);
            exponent >>>= 1;
            if (exponent != 0) base = base.multiply(base);
        }
        return product;
    }
}
