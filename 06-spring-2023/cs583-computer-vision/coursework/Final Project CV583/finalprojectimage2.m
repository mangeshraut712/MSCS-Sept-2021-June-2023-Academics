im = imread(fullfile(fileparts(mfilename('fullpath')), 'input2.png'));
corners = [34, 230; 570, 148; 730, 858; 136, 984]; % for image 2
[rectified_image, H] = rectifyPage(im, corners);
