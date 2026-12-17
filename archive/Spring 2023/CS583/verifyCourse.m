function verifyCourse(mode,output)
% Run from this folder in a fresh MATLAB batch process.
if nargin < 2, output = ''; end
isOctave = exist('OCTAVE_VERSION','builtin') ~= 0;
assert(any(strcmp(mode,{'octave','online','native'})) && isOctave == strcmp(mode,'octave'));
if ~isempty(output)
    assert(isfolder(output),'Use an existing absolute output directory.');
end
if isOctave
    fprintf('GNU Octave %s\n',version);
else
fprintf('MATLAB %s, %s\n', version, computer);
ver
end
source = fileparts(mfilename('fullpath'));
scratch = tempname;
mkdir(scratch);
previous = pwd;
cleanup = onCleanup(@() restoreFolder(previous,scratch));
visible = get(0,'defaultFigureVisible');
restoreVisibility = onCleanup(@() set(0,'defaultFigureVisible',visible));
set(0,'defaultFigureVisible','off');
folders = {'HW1','HW2','HW3','HW4','HW5','Final Project CV583'};
for i = 1:numel(folders)
    copyfile(fullfile(source,folders{i}),fullfile(scratch,folders{i}));
end
% Run both long exports last and report independent failures.
checks = {@colors, @edges, @circles, @testSeams, @cars, @clustering, ...
    @() page(1,output), @() page(2,output), @() video(1,mode,output), @() video(2,mode,output)};
indices = [1 2 3 4 5 5 6 6 4 4];
if isOctave
    checks = checks(1:8); % FFmpeg exports run separately.
end
failed = 0;
for i = 1:numel(checks)
    cd(fullfile(scratch,folders{indices(i)}));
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

function restoreFolder(previous,scratch)
cd(previous);
rmdir(scratch,'s');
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
testMajorCircles();
end

function testSeams()
testHW4
HW4
end

function cars()
[accuracy,predictions,files] = HW5(true);
computed = load('computed_features.mat');
reference = load(fullfile('CarData','grayscale_histograms.mat'));
assert(isequal(computed.X,round(4000*reference.X)));
assert(isequal(computed.Y,double(reference.Y)));
assert(isequal(size(computed.gradients),[1050,80]) && all(sum(computed.gradients,2)==4000));
assert(isequal(size(predictions),[350 2]));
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

function video(n,mode,output)
assert(startsWith(which('VideoWriter'),[matlabroot filesep]),'Expected MATLAB VideoWriter.');
assert(startsWith(which('VideoReader'),[matlabroot filesep]),'Expected MATLAB VideoReader.');
img = imread(sprintf('input_%d.png',n));
[h,w,~] = size(img);
if strcmp(mode,'online')
    file = sprintf('online_%d.avi',n);
else
    file = sprintf('native_%d.mp4',n);
end
last = seamCarvingVideo(img,file);
assert(isequal(size(last),[h 1 3]));
reader = VideoReader(file);
count = 0;
while hasFrame(reader)
    frame = readFrame(reader);
    assert(isequal(size(frame),[h+mod(h,2),w+mod(w,2),3]));
    count = count + 1;
end
assert(count==w-1);
if ~isempty(output)
    target = fullfile(output,file);
    assert(~isfile(target),'Output file exists.');
    copyfile(file,target);
end
fprintf('Decoded %d frames for input %d\n',count,n);
end
