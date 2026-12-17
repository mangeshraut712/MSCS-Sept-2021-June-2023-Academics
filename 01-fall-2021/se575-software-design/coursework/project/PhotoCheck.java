import java.awt.image.BufferedImage;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import javax.imageio.ImageIO;

/** Filesystem-only model of the case management project's photo regression. */
public final class PhotoCheck {
    private enum Record { TARGET, NEIGHBOR }

    private static Path photo(Path folder, Record record) {
        return folder.resolve(record.name() + ".jpg");
    }

    private static boolean remove(Path folder, Record record) throws Exception {
        return Files.deleteIfExists(photo(folder, record));
    }

    public static void main(String[] args) throws Exception {
        Path folder = Files.createTempDirectory(Path.of("."), "photos-");
        try {
            Path target = photo(folder, Record.TARGET);
            Path neighbor = photo(folder, Record.NEIGHBOR);
            BufferedImage sample = new BufferedImage(16, 12, BufferedImage.TYPE_INT_RGB);
            if (!ImageIO.write(sample, "jpg", target.toFile())) throw new Exception("Missing JPEG codec");
            BufferedImage loaded = ImageIO.read(target.toFile());
            assert loaded.getWidth() == 16 && loaded.getHeight() == 12;
            byte[] original = Files.readAllBytes(target);
            Files.write(neighbor, original);
            assert remove(folder, Record.TARGET);
            assert Files.notExists(target);
            assert !remove(folder, Record.TARGET);
            assert Arrays.equals(original, Files.readAllBytes(neighbor));
        } finally {
            for (Record record : Record.values()) Files.deleteIfExists(photo(folder, record));
            Files.delete(folder);
        }
    }
}
