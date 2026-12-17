function [accuracy, predictions, validationFiles] = HW5(showExamples)
% Compare grayscale and gradient histograms on one reproducible split.
if nargin == 0
    showExamples = true;
end
folder = fullfile(fileparts(mfilename('fullpath')), 'CarData', 'TrainImages');
files = [dir(fullfile(folder, 'neg-*.pgm')); dir(fullfile(folder, 'pos-*.pgm'))];
n = numel(files);
assert(n >= 8, 'Need enough labeled samples for five neighbors and validation.');
Y = double(strncmp({files.name}', 'pos-', 4));
X = zeros(n, 256);
gradients = zeros(n, 80);
for i = 1:n
    img = double(imread(fullfile(folder, files(i).name)));
    assert(isequal(size(img), [40 100]), 'Expected 40-by-100 grayscale images.');
    X(i,:) = accumarray(img(:)+1, 1, [256 1])';
    % Ten 20-by-20 cells, each contributing eight orientation counts.
    offset = 0;
    for col = 1:20:100
        for row = 1:20:40
            cellImage = img(row:row+19, col:col+19);
            dx = conv2(cellImage, [-1 0 1], 'same');
            dy = conv2(cellImage, [-1 0 1]', 'same');
            bins = min(8, 1 + floor((atan2(dy,dx) + pi) * (4/pi)));
            gradients(i,offset+(1:8)) = accumarray(bins(:), 1, [8 1])';
            offset = offset + 8;
        end
    end
end

% Keep the submitted .mat files intact.
save('computed_features.mat', 'X', 'Y', 'gradients', 'files', '-v7');
rng(0);
order = randperm(n);
count = floor(2*n/3);
train = order(1:count);
valid = order(count+1:end);
validationFiles = files(valid);
features = {X, gradients};
names = {'Grayscale', 'Gradient'};
predictions = zeros(numel(valid), 2);
accuracy = zeros(1,2);
for method = 1:2
    values = features{method};
    training = values(train,:);
    for i = 1:numel(valid)
        similarity = sum(min(training, values(valid(i),:)), 2);
        [~, nearest] = sort(similarity, 'descend');
        predictions(i,method) = mode(Y(train(nearest(1:5))));
    end
    correct = predictions(:,method) == Y(valid);
    accuracy(method) = mean(correct) * 100;
    fprintf('%s accuracy: %.2f%%\n', names{method}, accuracy(method));
    if showExamples
        figure('Name', names{method});
        titles = {'Correct car', 'Correct non-car', 'Missed car', 'False positive'};
        for panel = 1:4
            subplot(2,2,panel);
            idx = find(correct == (panel <= 2) & Y(valid) == mod(panel,2), 1);
            if isempty(idx)
                axis off;
                title([titles{panel} ' (none)']);
            else
                imshow(imread(fullfile(folder, validationFiles(idx).name)));
                title(titles{panel});
            end
        end
    end
end
end
