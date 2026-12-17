im = imread(fullfile(fileparts(mfilename('fullpath')), 'input1.png'));
corners = [140, 81; 410, 93; 400, 473; 24, 411]; %for image 1
[rectified_image, H] = rectifyPage(im, corners);
