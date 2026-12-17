function result = removeSeam(image, seam)
% Shift pixels left from the selected column in each row.
[h, w, channels] = size(image);
assert(w > 1 && isnumeric(seam) && isreal(seam) && isvector(seam) && ...
    numel(seam) == h && all(isfinite(seam(:))) && ...
    all(seam(:) == fix(seam(:)) & seam(:) >= 1 & seam(:) <= w) && ...
    all(abs(diff(double(seam(:)))) <= 1), 'Invalid seam.');
seam = double(seam);
cols = 1:w-1;
indices = (1:h)' + h * (cols - 1 + (cols >= seam(:)));
result = reshape(image(indices(:) + (0:channels-1)*h*w), h, w-1, channels);
end
