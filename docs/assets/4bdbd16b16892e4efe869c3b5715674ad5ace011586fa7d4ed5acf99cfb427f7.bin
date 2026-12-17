package UI;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.format.ResolverStyle;
import java.util.regex.Pattern;

public final class FormValidator {

    private static final Pattern MOBILE_PATTERN = Pattern.compile("^[0-9]{10,15}$");
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");
    private static final Pattern NUMBER_PATTERN = Pattern.compile("^[0-9]+$");
    private static final Pattern DECIMAL_PATTERN = Pattern.compile("^[0-9]+(?:\\.[0-9]{1,2})?$");
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("dd/MM/uuuu")
            .withResolverStyle(ResolverStyle.STRICT);

    private FormValidator() {
    }

    public static boolean isNotBlank(String value) {
        return value != null && !value.trim().isEmpty();
    }

    public static boolean isNumeric(String value) {
        return isNotBlank(value) && NUMBER_PATTERN.matcher(value.trim()).matches();
    }

    public static boolean isDecimal(String value) {
        return isNotBlank(value) && DECIMAL_PATTERN.matcher(value.trim()).matches();
    }

    public static boolean isValidMobile(String value) {
        return isNotBlank(value) && MOBILE_PATTERN.matcher(value.trim()).matches();
    }

    public static boolean isValidEmail(String value) {
        return isNotBlank(value) && EMAIL_PATTERN.matcher(value.trim()).matches();
    }

    public static boolean isValidDate(String value) {
        if (!isNotBlank(value)) {
            return false;
        }
        try {
            LocalDate.parse(value.trim(), DATE_FORMATTER);
            return true;
        } catch (DateTimeParseException ex) {
            return false;
        }
    }
}
