function testHW4()
% Compare dynamic programming with exhaustive paths on a tiny image.
E = [5 1 6; 1 9 2; 9 2 7; 6 8 1];
[path,cost] = optimalSeam(E);
possible = Inf;
for i = 0:3^4-1
    p = dec2base(i,3,4) - '0' + 1;
    if all(abs(diff(p)) <= 1)
        possible = min(possible, sum(E(sub2ind(size(E),1:4,p))));
    end
end
assert(cost == possible && isequal(path,[2;1;2;3]));
assert(isequal(optimalSeam([3;2;1]),ones(3,1)));
sample = uint8([0 100; 100 200]);
assert(isequal(resizeSamples(sample,2,2,'nearest'),sample));
assert(isequal(resizeSamples(sample,2,2,'bilinear'),sample));
expanded = resizeSamples(sample,4,4,'bilinear');
assert(expanded(1,1) == 0 && expanded(3,3) == 100 && expanded(4,4) == 200);
assert(isequal(removeSeam(sample,[1;2]),uint8([100;100])));
for invalid = {[0;1], [2;3], [1.5;2], [NaN;1], [1;Inf], [1;1;1]}
    rejected = false;
    try
        removeSeam(sample, invalid{1});
    catch problem
        rejected = strcmp(problem.message, 'Invalid seam.');
    end
    assert(rejected);
end
for i = 1:2
    img = imread(sprintf('input_%d.png',i));
    [path,cost,overlay] = HW4(img);
    E = computeEnergy(img);
    idx = sub2ind(size(E),(1:size(E,1))',path);
    assert(all(abs(diff(path)) <= 1) && abs(cost-sum(E(idx))) < 1e-6);
    assert(all(overlay(idx)==255 & overlay(idx+numel(E))==0 & overlay(idx+2*numel(E))==0));
    assert(isequal(size(resizeSamples(img,550,350,'nearest')), [350 550 3]));
    assert(isequal(size(resizeSamples(img,350,300,'bilinear')), [300 350 3]));
    img = resizeSamples(img,16,11,'nearest');
    while size(img,2) > 1
        path = HW4(img);
        img = removeSeam(img,path);
    end
    assert(isequal(size(img), [11 1 3]));
end
disp('HW4 tests passed');
end
