function [rectified_image, H] = rectifyPage(im, corners)
% Detect line candidates, then rectify using the supplied manual corners.
% Convert to grayscale
im_gray = rgb2gray(im);

% Define a smoothing kernel
sigma = 1;
filt_size = 2 * ceil(3 * sigma) + 1;
d = floor(filt_size/2);
g = exp(-(-d:d).^2/(2*sigma^2));
G = (g'*g)/sum(g)^2;

% Apply the smoothing kernel
im_smooth = conv2(double(im_gray), G, 'same');

% Define an edge kernel
sobel_x = [-1 0 1; -2 0 2; -1 0 1];
sobel_y = [-1 -2 -1; 0 0 0; 1 2 1];

% Compute the gradient of the smoothed image
im_grad_x = conv2(im_smooth, sobel_x, 'same');
im_grad_y = conv2(im_smooth, sobel_y, 'same');

% Compute the magnitude and direction of the gradient
im_grad_mag = sqrt(im_grad_x.^2 + im_grad_y.^2);
im_grad_dir = atan2(im_grad_y, im_grad_x);

% Threshold the gradient magnitude to obtain edge pixels
thresh = 290;
im_edges = im_grad_mag > thresh;

figure;
subplot(1, 2, 1);
imshow(im);
title('Original Image');
subplot(1, 2, 2);
imshow(im_edges);
title('Edge Image');

% Part 2: Hough Transform for Line Detection

% Define range of theta and rho values
theta_range = 0:180;
rho_max = round(sqrt(size(im_edges, 1)^2 + size(im_edges, 2)^2));
rho_range = -rho_max:rho_max;

% Initialize Hough accumulator array
H = zeros(length(rho_range), length(theta_range));

% Loop over all edge pixels
[edge_rows, edge_cols] = find(im_edges);
for j = 1:numel(theta_range)
    rho = round(edge_cols*cosd(theta_range(j)) + edge_rows*sind(theta_range(j)));
    H(:,j) = accumarray(rho + rho_max + 1, 1, [numel(rho_range),1]);
end

figure;
imagesc(theta_range,rho_range,H); colormap gray;
title('Hough Transform');

% Part 3: Relevant Line Identification

% Find peaks in Hough Transform
peaks = zeros(0,2);
remaining = H;
num_peaks = 6;
thresh = 0.5 * max(H(:)); % set a threshold for peak detection

while size(peaks, 1) < num_peaks
    [max_val, max_idx] = max(remaining(:));
    if max_val <= 0 || max_val < thresh
        break;
    end
    [rho_idx, theta_idx] = ind2sub(size(H), max_idx);
    peaks = [peaks; rho_idx, theta_idx];
    % Suppress neighboring bins
    rho_start = max(1, rho_idx - 1);
    rho_end = min(size(H, 1), rho_idx + 1);
    theta_start = max(1, theta_idx - 1);
    theta_end = min(size(H, 2), theta_idx + 1);
    remaining(rho_start:rho_end, theta_start:theta_end) = 0;
end

% Superimpose peaks on the Hough transform
figure;
imagesc(theta_range,rho_range,H); colormap gray;
title('Hough Transform with Detected Peaks');
hold on;
for i = 1:size(peaks, 1)
    iPeak = peaks(i, 1);
    jPeak = peaks(i, 2);
    plot(theta_range(jPeak), rho_range(iPeak), 'rx', 'MarkerSize', 5, 'LineWidth', 2);
end
hold off;

% Choose the number of clusters
num_peaks = size(peaks,1);
k = min(4,num_peaks);

% Randomly select k peaks as initial cluster centers
rng(0); % For reproducibility
cluster_centers = peaks(randperm(size(peaks, 1), k), :);

% Perform k-means clustering
clusters = zeros(num_peaks, 1);
for iter = 1:10
    % Assign each peak to the nearest cluster center
    for i = 1:num_peaks
        distances = sqrt(sum((peaks(i, :) - cluster_centers).^2, 2));
        [~, cluster_idx] = min(distances);
        clusters(i) = cluster_idx;
    end

    % Update the cluster centers
    for j = 1:k
        cluster_points = peaks(clusters == j, :);
        if ~isempty(cluster_points)
            cluster_centers(j, :) = mean(cluster_points,1);
        end
    end
end

% Plot lines grouped by cluster
figure;
imshow(im_edges);
hold on;

for i = 1:num_peaks
    rho_idx = peaks(i, 1);
    theta_idx = peaks(i, 2);
    rho = rho_range(rho_idx);
    theta = deg2rad(theta_range(theta_idx));
    if abs(sin(theta)) > abs(cos(theta))
        % Line is closer to horizontal
        m = -cos(theta) / sin(theta);
        b = rho / sin(theta);
        x1 = 1;
        y1 = m * x1 + b;
        x2 = size(im_gray, 2);
        y2 = m * x2 + b;
    else
        % Line is closer to vertical
        m = -sin(theta) / cos(theta);
        b = rho / cos(theta);
        y1 = 1;
        x1 = m * y1 + b;
        y2 = size(im_gray, 1);
        x2 = m * y2 + b;
    end
    colors = 'rgby';
    line([x1, x2], [y1, y2], 'Color', colors(clusters(i)), 'LineWidth', 2);
end

hold off;

% Part 4: manual corners
% Draw lines using the corner points
figure;
imshow(im_edges);
hold on;
colors = ['r', 'g', 'b', 'y'];
for i = 1:size(corners, 1)
    if i < size(corners, 1)
        next_point = corners(i+1, :);
    else
        next_point = corners(1, :);
    end
    line([corners(i, 1), next_point(1)], [corners(i, 2), next_point(2)], 'Color', colors(i), 'LineWidth', 2);
end
hold off;
title('Detected Lines');

% Part 5: Image Rectification

% Define the coordinates of the four corner points in the rectified image
corner_points_rectified = [1, 1; 8.5*300, 1; 8.5*300, 11*300; 1, 11*300];

% Normalize both point sets before the direct linear transform. Products
% of raw pixel coordinates otherwise dominate the constant column in A.
[src, Ts] = normalizeCorners(corners);
[dst, Td] = normalizeCorners(corner_points_rectified);
A = [];
for i = 1:4
    x_src = src(i, 1);
    y_src = src(i, 2);
    x_dst = dst(i, 1);
    y_dst = dst(i, 2);

    A = [A; -x_src, -y_src, -1, 0, 0, 0, x_src*x_dst, y_src*x_dst, x_dst;
             0, 0, 0, -x_src, -y_src, -1, x_src*y_dst, y_src*y_dst, y_dst];
end

[~, S, V] = svd(A);
assert(S(8,8) > 100*eps(S(1,1)), 'Degenerate page corners.');
H = Td \ (reshape(V(:, end), 3, 3)' * Ts);

% Inverse homography transformation to map points from rectified image to original image
H_inv = inv(H);

% Create a blank rectified image
rectified_width = 8.5*300; % Assuming 300 dpi resolution for the rectified image
rectified_height = 11*300;
rectified_image = uint8(zeros(rectified_height, rectified_width, size(im, 3)));

% Inverse-map a row at a time to limit memory, using nearest sampling.
x = 1:rectified_width;
for y = 1:rectified_height
    source = H_inv * [x; y*ones(size(x)); ones(size(x))];
    u = round(source(1,:) ./ source(3,:));
    v = round(source(2,:) ./ source(3,:));
    valid = u >= 1 & u <= size(im,2) & v >= 1 & v <= size(im,1);
    pixels = sub2ind(size(im_gray),v(valid),u(valid));
    for c = 1:size(im,3)
        rectified_image(y,valid,c) = im(pixels + (c-1)*numel(im_gray));
    end
end

% Display the rectified image
figure;
subplot(1,2,1); imshow(im); title('Original image');
subplot(1,2,2); imshow(rectified_image); title('Rectified image');

end


function [points, T] = normalizeCorners(points)
center = mean(points,1);
delta = points - center;
radius = mean(hypot(delta(:,1),delta(:,2)));
assert(isfinite(radius) && radius > 0, 'Invalid page corners.');
scale = sqrt(2)/radius;
points = scale * delta;
T = [scale 0 -scale*center(1); 0 scale -scale*center(2); 0 0 1];
end
