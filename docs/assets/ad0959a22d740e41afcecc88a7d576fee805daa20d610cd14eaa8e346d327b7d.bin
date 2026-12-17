function result = resizeSamples(image, width, height, method)
% Use the assignment's one-based mapping. Clamp outside the first sample.
validateattributes(width, {'numeric'}, {'scalar','integer','positive','finite'});
validateattributes(height, {'numeric'}, {'scalar','integer','positive','finite'});
[h, w, channels] = size(image);
x = max(1, (1:width)*w/width);
y = max(1, (1:height)'*h/height);
switch method
    case 'nearest'
        result = image(round(y), round(x), :);
    case 'bilinear'
        % Round once after interpolation, avoiding intermediate uint8 saturation.
        dx = x - floor(x);
        dy = y - floor(y);
        result = zeros(height, width, channels, class(image));
        for c = 1:channels
            plane = double(image(:,:,c));
            horizontal = (1-dx).*plane(:,floor(x)) + dx.*plane(:,ceil(x));
            result(:,:,c) = (1-dy).*horizontal(floor(y),:) + dy.*horizontal(ceil(y),:);
        end
    otherwise
        error('Use nearest or bilinear sampling.');
end
end
