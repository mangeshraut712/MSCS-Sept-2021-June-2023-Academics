import java.util.List;

public final class ServerPipelineSelfTest {

    public static void main(String[] args) {
        shouldGenerateAllCircularShiftsAndSortCaseInsensitive();
        shouldPreserveDuplicateShiftedLines();
        shouldIgnoreBlankInput();
        System.out.println("SERVER_PIPELINE_SELF_TEST_OK");
    }

    private static void shouldGenerateAllCircularShiftsAndSortCaseInsensitive() {
        MasterControl masterControl = new MasterControl();
        List<String> result = masterControl.start(List.of("beta Alpha"));

        assertEquals(2, result.size(), "Expected two circular shifts");
        assertEquals("Alpha beta", result.get(0), "Unexpected first sorted shift");
        assertEquals("beta Alpha", result.get(1), "Unexpected second sorted shift");
    }

    private static void shouldPreserveDuplicateShiftedLines() {
        MasterControl masterControl = new MasterControl();
        List<String> result = masterControl.start(List.of("go go"));

        assertEquals(2, result.size(), "Duplicate shifts should be preserved");
        assertEquals("go go", result.get(0), "First duplicate shift mismatch");
        assertEquals("go go", result.get(1), "Second duplicate shift mismatch");
    }

    private static void shouldIgnoreBlankInput() {
        MasterControl masterControl = new MasterControl();
        List<String> result = masterControl.start(List.of("   "));

        assertEquals(0, result.size(), "Blank input should not generate shifts");
    }

    private static void assertEquals(Object expected, Object actual, String message) {
        if (expected == null ? actual != null : !expected.equals(actual)) {
            throw new IllegalStateException(message + " | expected=" + expected + " actual=" + actual);
        }
    }
}
