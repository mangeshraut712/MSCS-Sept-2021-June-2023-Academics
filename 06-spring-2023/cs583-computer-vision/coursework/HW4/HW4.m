function [seam, seamEnergy, overlay] = HW4(image)
% Return the minimum-energy vertical path, its total cost and an RGB preview.
if nargin == 0
    image = imread(fullfile(fileparts(mfilename('fullpath')), 'input_2.png'));
end
energy = computeEnergy(image);
[seam, seamEnergy] = optimalSeam(energy);
if nargout == 0 || nargout == 3
    overlay = image;
    if size(image, 3) == 1
        overlay = repmat(image, [1 1 3]);
    end
    pixels = numel(energy);
    idx = sub2ind(size(energy), (1:size(energy,1))', seam);
    red = 1;
    if isinteger(image)
        red = intmax(class(image));
    end
    overlay(idx) = red;
    overlay(idx + pixels) = 0;
    overlay(idx + 2*pixels) = 0;
end
if nargout == 0
    figure;
    subplot(1,2,1); imshow(energy, []); title('Energy');
    subplot(1,2,2); imshow(overlay); title('Optimal seam');
end
end
