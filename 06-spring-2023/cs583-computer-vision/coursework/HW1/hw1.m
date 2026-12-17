% 1 RGB → Grayscale

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to grayscale
gray = uint8(0.2989*double(im(:,:,1)) + 0.5870*double(im(:,:,2)) + 0.1140*double(im(:,:,3)));

% Display the grayscale image
imshow(gray);

% Save the grayscale image
imwrite(gray, 'grayscale.jpg');





% 2 RGB → Binary

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to grayscale
gray = uint8(0.2989*double(im(:,:,1)) + 0.5870*double(im(:,:,2)) + 0.1140*double(im(:,:,3)));

% Threshold the grayscale image at 25%
thresh = 0.25*255;
binary = gray > thresh;

% Save the grayscale image
imwrite(gray, 'grayscale.jpg');

% Save the binary image
imwrite(binary, 'binary_25_t.jpg');

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to grayscale
gray = uint8(0.2989*double(im(:,:,1)) + 0.5870*double(im(:,:,2)) + 0.1140*double(im(:,:,3)));

% Threshold the grayscale image at 50%
thresh = 0.5*255;
binary = gray > thresh;

% Save the grayscale image
imwrite(gray, 'grayscale.jpg');

% Save the binary image
imwrite(binary, 'binary_50_t.jpg');

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to grayscale
gray = uint8(0.2989*double(im(:,:,1)) + 0.5870*double(im(:,:,2)) + 0.1140*double(im(:,:,3)));

% Threshold the grayscale image at 75%
thresh = 0.75*255;
binary = gray > thresh;

% Save the grayscale image
imwrite(gray, 'grayscale.jpg');

% Save the binary image
imwrite(binary, 'binary_75_t.jpg');





% 3 Gamma Correction

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to double data type
im = im2double(im);

% Apply gamma correction
gamma = [0.2];
for i = 1:3
  im(:,:,i) = im(:,:,i).^0.2;
end

% Save the gamma-corrected images
imwrite(im, 'gamma_0.2.jpg');

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to double data type
im = im2double(im);

% Apply gamma correction
gamma = [1];
for i = 1:3
  im(:,:,i) = im(:,:,i).^1;
end

% Save the gamma-corrected images
imwrite(im, 'gamma_1.jpg');

% Read in the color image
im = imread('input_1.jpg');

% Convert the image to double data type
im = im2double(im);

% Apply gamma correction
gamma = [50];
for i = 1:3
  im(:,:,i) = im(:,:,i).^50;
end

% Save the gamma-corrected images
imwrite(im, 'gamma_50.jpg');





% 4 Changing Hue

% Load the image
img = imread('input_1.jpg');

% Convert the image from uint8 to double
img = im2double(img);

% RGB to HSV, computing hue only for chromatic pixels.
R = img(:,:,1);
G = img(:,:,2);
B = img(:,:,3);
V = max(img,[],3);
delta = V - min(img,[],3);
S = zeros(size(V));
S(V > 0) = delta(V > 0) ./ V(V > 0);
H = zeros(size(V));
mask = delta > 0 & V == R;
H(mask) = mod((G(mask) - B(mask)) ./ delta(mask), 6);
mask = delta > 0 & V == G;
H(mask) = (B(mask) - R(mask)) ./ delta(mask) + 2;
mask = delta > 0 & V == B;
H(mask) = (R(mask) - G(mask)) ./ delta(mask) + 4;
H = mod(H * 60 + 50, 360);

% Reconstruct each RGB channel from the six hue sectors.
C = V .* S;
X = C .* (1 - abs(mod(H / 60, 2) - 1));
offset = V - C;
sector = floor(H / 60);
R = C .* (sector == 0 | sector == 5) + X .* (sector == 1 | sector == 4);
G = C .* (sector == 1 | sector == 2) + X .* (sector == 0 | sector == 3);
B = C .* (sector == 3 | sector == 4) + X .* (sector == 2 | sector == 5);
rgb = cat(3, R, G, B) + offset;
imwrite(uint8(255.*rgb), 'hue_image.jpg');

% 5 Histograms

% Grayscale histogram

% Count the same rounded uint8 pixels used for thresholding.
grayHist = zeros(1, 256);
for i = 1:numel(gray)
    bin = double(gray(i)) + 1;
    grayHist(bin) = grayHist(bin) + 1;
end
grayHist = grayHist / sum(grayHist);

figure('Name', 'Grayscale Histogram');
bar(linspace(0, 255, 256), grayHist, 'hist');
xlabel('Intensity');
ylabel('Frequency');
title('Grayscale Histogram');

% Red channel histogram

img = imread('input_1.jpg');
img = double(img);

redHist = zeros(1, 256);
channel = img(:,:,1);
for i = 1:numel(channel)
    redHist(channel(i)+1) = redHist(channel(i)+1) + 1;
end
redHist = redHist / sum(redHist);

figure('Name', 'Redscale Histogram');
bar(linspace(0, 255, 256), redHist, 'hist');
xlabel('Intensity');
ylabel('Frequency');
title('Redscale Histogram');

% Green channel histogram

img = imread('input_1.jpg');
img = double(img);

greenHist = zeros(1, 256);
channel = img(:,:,2);
for i = 1:numel(channel)
    greenHist(channel(i)+1) = greenHist(channel(i)+1) + 1;
end
greenHist = greenHist / sum(greenHist);

figure('Name', 'Greenscale Histogram');
bar(linspace(0, 255, 256), greenHist, 'hist');
xlabel('Intensity');
ylabel('Frequency');
title('Greenscale Histogram');

% Blue channel histogram

img = imread('input_1.jpg');
img = double(img);

blueHist = zeros(1, 256);
channel = img(:,:,3);
for i = 1:numel(channel)
    blueHist(channel(i)+1) = blueHist(channel(i)+1) + 1;
end
blueHist = blueHist / sum(blueHist);

figure('Name', 'Bluescale Histogram');
bar(linspace(0, 255, 256), blueHist, 'hist');
xlabel('Intensity');
ylabel('Frequency');
title('Bluescale Histogram');