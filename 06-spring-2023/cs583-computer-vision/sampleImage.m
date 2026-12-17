function img = sampleImage(n)
% Two deterministic RGB patterns with a sharp boundary and a smooth ramp.
[x,y] = meshgrid(1:48,1:32);
img = uint8(cat(3, 4*x, 6*y, 210*((x-12*n).^2 + (y-16).^2 < 64)));
end
