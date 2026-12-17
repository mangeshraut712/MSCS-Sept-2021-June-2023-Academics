function energy = computeEnergy(image)
% Gaussian smoothing (sigma 1), followed by the Sobel gradient magnitude.
if size(image,3) == 3
    image = rgb2gray(image);
end
g = exp(-(-2:2).^2 / 2);
g = g / sum(g);
smoothed = conv2(g', g, double(image), 'same');
sobel = [-1 0 1; -2 0 2; -1 0 1];
energy = hypot(conv2(smoothed, sobel, 'same'), conv2(smoothed, sobel', 'same'));
end
