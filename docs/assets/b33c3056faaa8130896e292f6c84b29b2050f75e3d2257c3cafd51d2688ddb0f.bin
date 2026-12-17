function verifySynthetic(output)
set(0,'defaultFigureVisible','off');
source = pwd;
checks = {@colors, @edges, @circles, @testSeams, @cars, @clustering, ...
    @() page(1,output), @() page(2,output)};
folders = {'HW1','HW2','HW3','HW4','HW5','HW5','Final Project CV583','Final Project CV583'};
failed = 0;
for i = 1:numel(checks)
    cd(fullfile(source,folders{i}));
    label = func2str(checks{i});
    before = findall(0,'type','figure');
    try
        checks{i}();
        fprintf('PASS %s\n',label);
    catch problem
        failed = failed + 1;
        fprintf(2,'FAIL %s: %s\n',label,problem.message);
        for frame=1:numel(problem.stack)
            fprintf(2,'  %s line %d\n',problem.stack(frame).name,problem.stack(frame).line);
        end
    end
    figs = findall(0,'type','figure');
    for f=1:numel(figs)
        if ~any(figs(f)==before), delete(figs(f)); end
    end
end
assert(failed == 0,'%d checks failed.',failed);
end

function colors()
% Declare script outputs so MATLAB does not call the gray colormap.
gray = []; binary = [];
hw1
original = imread('input_1.jpg');
reference = rgb2hsv(im2double(original));
reference(:,:,1) = mod(reference(:,:,1) + 50/360,1);
reference = hsv2rgb(reference);
assert(max(abs(reference(:)-rgb(:))) < 1e-10);
expectedGray = uint8(0.2989*double(original(:,:,1)) + 0.5870*double(original(:,:,2)) + 0.1140*double(original(:,:,3)));
assert(isequal(gray,expectedGray));
assert(isequal(binary,expectedGray > 0.75*255));
grayCounts = accumarray(double(expectedGray(:))+1,1,[256 1]);
assert(isequal(grayHist,grayCounts'/numel(expectedGray)));
observed = [redHist;greenHist;blueHist];
for c = 1:3
    plane = double(original(:,:,c));
    counts = accumarray(plane(:)+1,1,[256 1]);
    assert(isequal(observed(c,:),counts'/numel(plane)));
end
end

function edges()
r = HW2(true);
assert(numel(r)==2);
for entry = r
    assert(any(entry.edges(:)) && all(entry.suppressed(entry.edges) > entry.thresholds(1)));
    assert(all(entry.edges(entry.suppressed > entry.thresholds(2))));
end
end

function circles()
[lineFit,synthetic,dominant,major] = HW3(true);
assert(abs(lineFit(1)-1)<1e-8 && abs(lineFit(2)+100)<1);
assert(isequal(synthetic,[100 200 50]) && ~isempty(dominant) && ~isempty(major));
assert(norm(dominant-[65 65 36]) < 3);
end

function testSeams()
testHW4
HW4
end

function cars()
[accuracy,predictions,files] = HW5(true);
computed = load('computed_features.mat');
assert(isequal(size(computed.X),[24 256]) && all(sum(computed.X,2)==4000));
assert(isequal(size(computed.gradients),[24 80]) && all(sum(computed.gradients,2)==4000));
assert(isequal(size(predictions),[8 2]) && all(accuracy == 100));
labels = strncmp({files.name}', 'pos-', 4);
assert(all(abs(accuracy - 100*mean(predictions==labels,1)) < 1e-8));
end

function clustering()
theory
assert(norm(L*fiedlerVector - fiedlerValue*fiedlerVector) < 1e-8);
assert(~isempty(group1) && ~isempty(group2));
end

function page(n,output)
if n == 1
    finalprojectimage1
    % The independent inverse map gives x=403.4999999633 and y=136.455307.
    assert(isequal(rectified_image(525,2506,:),im(136,403,:)));
else
    finalprojectimage2
end
assert(isequal(size(rectified_image),[3300 2550 3]));
if ~isempty(output)
    filename = fullfile(output,sprintf('page%d.png',n));
    assert(~isfile(filename),'Output file exists.');
    imwrite(rectified_image,filename);
end
mapped = H * [corners ones(4,1)]';
expected = [1 2550 2550 1; 1 1 3300 3300];
assert(norm(mapped(1:2,:)./mapped(3,:) - expected) < 1e-5);
end
