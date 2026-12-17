function results = HW2(showPlots)
% Manual Gaussian filtering, gradients, nonmaximum suppression and hysteresis.
if nargin == 0
    showPlots = true;
end
folder = fileparts(mfilename('fullpath'));
files = {'circles1.gif', 'input_1_example.jpg'};
for i = 1:2
    [image, map] = imread(fullfile(folder, files{i}));
    if ~isempty(map)
        image = ind2rgb(image, map);
    end
    if size(image,3) == 3
        image = rgb2gray(image);
    end
    gray = im2double(image);
    if i == 1
        sizes = [9 3 5 7];
        if showPlots
            figure;
            subplot(2,3,1); imshow(gray); title('Original');
        end
        for sigma = 1:4
            sample = smoothInterior(gray, sizes(sigma), sigma);
            if showPlots
                subplot(2,3,sigma+1); imshow(sample);
                title(sprintf('K = %d, sigma = %d', sizes(sigma), sigma));
            end
        end
    end
    smoothed = smoothInterior(gray, 3, 1);
    if showPlots
        figure;
    end
    for stage = 1:2
        source = gray;
        if stage == 2
            source = smoothed;
        end
        dx = zeros(size(gray));
        dy = zeros(size(gray));
        dx(:,2:end-1) = source(:,3:end) - source(:,1:end-2);
        dy(2:end-1,:) = source(3:end,:) - source(1:end-2,:);
        magnitude = hypot(dx,dy);
        if showPlots
            subplot(2,3,3*stage-2); imshow(abs(dx), []); title('|dx|');
            subplot(2,3,3*stage-1); imshow(abs(dy), []); title('|dy|');
            subplot(2,3,3*stage); imshow(magnitude, []); title('Magnitude');
        end
    end

    % Compare along the gradient direction, breaking plateaus on one side.
    direction = mod(round(atan2(dy,dx)/(pi/4)),4);
    shifts = [0 1; 1 1; 1 0; 1 -1];
    suppressed = zeros(size(gray));
    for bin = 0:3
        shift = shifts(bin+1,:);
        keep = direction == bin & magnitude > circshift(magnitude,shift) & ...
            magnitude >= circshift(magnitude,-shift);
        suppressed(keep) = magnitude(keep);
    end
    suppressed([1:2 end-1:end],:) = 0;
    suppressed(:,[1:2 end-1:end]) = 0;

    % Keep weak edges connected to a strong edge by an eight-neighbor path.
    high = 0.30 * max(suppressed(:));
    low = high / 2;
    edges = suppressed > high;
    stack = find(edges);
    while ~isempty(stack)
        [r,c] = ind2sub(size(edges), stack(end));
        stack(end) = [];
        for row = r-1:r+1
            for col = c-1:c+1
                if ~edges(row,col) && suppressed(row,col) > low
                    edges(row,col) = true;
                    stack(end+1) = sub2ind(size(edges),row,col);
                end
            end
        end
    end
    results(i) = struct('smoothed',smoothed,'magnitude',magnitude, ...
        'suppressed',suppressed,'edges',edges,'thresholds',[low high]);
    if showPlots
        figure('Name', files{i});
        subplot(2,3,1); imshow(gray); title('Original');
        subplot(2,3,2); imshow(smoothed); title('Smoothed');
        subplot(2,3,3); imshow(magnitude, []); title('Magnitude');
        subplot(2,3,4); imshow(suppressed, []); title('Nonmaximum suppression');
        subplot(2,3,5); imshow(edges); title('Hysteresis');
    end
end
end

function output = smoothInterior(image, K, sigma)
% Explicitly sum shifted neighborhoods, leaving a zero border.
d = floor(K/2);
[x,y] = meshgrid(-d:d);
kernel = exp(-(x.^2 + y.^2)/(2*sigma^2));
kernel = kernel / sum(kernel(:));
rows = 1+d:size(image,1)-d;
cols = 1+d:size(image,2)-d;
output = zeros(size(image));
for r = -d:d
    for c = -d:d
        output(rows,cols) = output(rows,cols) + ...
            kernel(r+d+1,c+d+1)*image(rows+r,cols+c);
    end
end
end
