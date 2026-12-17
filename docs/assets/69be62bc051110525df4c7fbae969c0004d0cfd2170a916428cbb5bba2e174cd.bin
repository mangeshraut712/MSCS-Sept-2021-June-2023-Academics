function [lineParams, circle, dominant, major] = HW3(showPlots)
% Hough voting for known synthetic geometry and real image edges.
if nargin == 0
    showPlots = true;
end
img = false(400,400);
x = 101:400;
img(sub2ind(size(img),x-100,x)) = true;
angle = linspace(0,2*pi,1000);
img(sub2ind(size(img),round(200+50*sin(angle)), round(100+50*cos(angle)))) = true;

% Parameterize lines as rho = x*cos(theta) + y*sin(theta).
[y,x] = find(img);
angles = -90:89;
limit = ceil(hypot(size(img,1), size(img,2)));
rho = -limit:limit;
votes = zeros(numel(rho), numel(angles));
for j = 1:numel(angles)
    bins = round(x*cosd(angles(j)) + y*sind(angles(j))) + limit + 1;
    votes(:,j) = accumarray(bins,1,[numel(rho) 1]);
end
[~,idx] = max(votes(:));
[row,col] = ind2sub(size(votes),idx);
theta = angles(col);
lineParams = [-cosd(theta)/sind(theta), rho(row)/sind(theta)];
fprintf('theta=%g, rho=%g, slope=%g, intercept=%g\n', theta,rho(row),lineParams);
[circle,slice] = circleVotes(img, 1:limit-1);
disp('Synthetic [x y radius]'); disp(circle);
if showPlots
    figure;
    subplot(1,3,1); imshow(img); hold on; drawCircles(circle);
    subplot(1,3,2); imagesc(angles,rho,votes); title('Line votes');
    subplot(1,3,3); imshow(slice,[]); title('Peak radius slice');
end

[I,map] = imread(fullfile(fileparts(mfilename('fullpath')), 'circles.gif'));
if ~isempty(map)
    I = ind2rgb(I,map);
end
if size(I,3) == 3
    I = rgb2gray(I);
end
sobel = [-1 0 1; -2 0 2; -1 0 1];
gradient = hypot(conv2(double(I),sobel,'same'),conv2(double(I),sobel','same'));
for threshold = [0.5 0.25]
    edges = gradient > threshold*max(gradient(:));
    if threshold == 0.5
        dominant = circleVotes(edges,20:100);
        displayCircles = dominant;
    else
        [~,~,major] = circleVotes(edges,20:100);
        displayCircles = major;
    end
    disp('Detected [x y radius]'); disp(displayCircles);
    if showPlots
        figure;
        subplot(1,3,1); imshow(I); title('Original');
        subplot(1,3,2); imshow(edges); title('Edges');
        subplot(1,3,3); imshow(I); hold on; drawCircles(displayCircles);
    end
end
end

function [best,slice,major] = circleVotes(edges,radii)
% Stream one radius at a time. Vote for paired (row,column) centers.
[h,w] = size(edges);
[y,x] = find(edges);
angles = 0:359;
dx = cosd(angles);
dy = sind(angles);
peak = 0;
candidates = zeros(0,4);
best = [];
slice = [];
for r = radii
    offsets = unique(round(r*[dx(:) dy(:)]),'rows');
    cols = x - offsets(:,1)';
    rows = y - offsets(:,2)';
    valid = rows >= 1 & rows <= h & cols >= 1 & cols <= w;
    idx = rows(valid) + (cols(valid)-1)*h;
    votes = reshape(accumarray(idx(:),1,[h*w 1]),h,w);
    [score,k] = max(votes(:));
    if score > peak
        peak = score;
        [row,col] = ind2sub([h w], k);
        best = [col row r];
        slice = votes;
    end
    if nargout > 2 && score > 0
        % Local spatial maxima, followed by suppression across all radii.
        % Count support per distinct sampled perimeter pixel. A global
        % vote cutoff disproportionately rejects the smaller circles.
        keep = votes >= 0.6*size(offsets,1);
        for shift = [0 1; 1 0; 1 1; 1 -1]'
            keep = keep & votes > circshift(votes,shift') & votes >= circshift(votes,-shift');
        end
        [row,col] = find(keep);
        candidates = [candidates; col row repmat(r,numel(row),1) votes(keep)];
    end
end
major = zeros(0,3);
if nargout > 2
    candidates = sortrows(candidates,[-3 -4]);
    for i = 1:size(candidates,1)
        c = candidates(i,1:3);
        if all(hypot(major(:,1)-c(1),major(:,2)-c(2)) >= major(:,3)+c(3))
            major(end+1,:) = c;
        end
    end
end
end

function drawCircles(circles)
theta = linspace(0,2*pi,361);
for i = 1:size(circles,1)
    c = circles(i,:);
    plot(c(1)+c(3)*cos(theta),c(2)+c(3)*sin(theta),'r','LineWidth',2);
end
end
