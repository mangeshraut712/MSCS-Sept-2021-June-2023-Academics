function image = seamCarvingVideo(image, filename)
% Write a padded RGB frame before every removal. Return the final column.
assert(~exist(filename, 'file'), 'Choose a new filename to preserve existing videos.');
assert(isa(image,'uint8') && size(image,3) == 3 && size(image,2) > 1, ...
    'Use an 8-bit RGB image at least two columns wide.');
[h,w,~] = size(image);
frame = zeros(h+mod(h,2), w+mod(w,2), 3, 'uint8');
octave = exist('OCTAVE_VERSION','builtin') ~= 0;
if octave
    % FFmpeg writes to a private staging directory. No user path enters the shell.
    assert(endsWith(filename,'.mp4'), 'Octave export requires an .mp4 filename.');
    destination = make_absolute_filename(filename);
    stage = tempname();
    mkdir(stage);
    previous = pwd;
    oldPath = path;
    addpath(fileparts(mfilename('fullpath')));
    cleanup = onCleanup(@() restoreDirectory(previous,stage,oldPath));
    cd(stage);
    cmd = sprintf(['ffmpeg -nostdin -v error -f rawvideo -pix_fmt rgb24 -s %dx%d ' ...
        '-r 30 -i pipe:0 -c:v libx264 -threads 2 -preset veryfast -crf 18 ' ...
        '-pix_fmt yuv420p -movflags +faststart video.mp4'],size(frame,2),size(frame,1));
    stream = popen(cmd,'w');
    assert(stream >= 0,'Cannot start FFmpeg.');
    guard = onCleanup(@() pclose(stream));
else
    profile = 'MPEG-4';
    if endsWith(filename,'.avi')
        profile = 'Motion JPEG AVI';
    end
    writer = VideoWriter(filename, profile);
    open(writer);
    cleanup = onCleanup(@() close(writer));
end
while size(image,2) > 1
    [seam, ~, overlay] = HW4(image);
    frame(:) = 0;
    frame(1:h, 1:size(image,2), :) = overlay;
    if octave
        count = fwrite(stream,permute(frame,[3 2 1]),'uint8');
        assert(count == numel(frame),'Incomplete FFmpeg frame.');
    else
        writeVideo(writer, frame);
    end
    image = removeSeam(image, seam);
end
if octave
    clear guard
    [status,frames] = system(['ffprobe -v error -select_streams v:0 -count_frames ' ...
        '-show_entries stream=nb_read_frames -of csv=p=0 video.mp4']);
    assert(status == 0 && str2double(frames) == w-1,'Incomplete FFmpeg output.');
    assert(~isfile(destination),'Destination already exists.');
    [ok,message] = movefile('video.mp4',destination);
    assert(ok,message);
end
end

function restoreDirectory(previous,stage,oldPath)
cd(previous);
path(oldPath);
rmdir(stage,'s');
end
