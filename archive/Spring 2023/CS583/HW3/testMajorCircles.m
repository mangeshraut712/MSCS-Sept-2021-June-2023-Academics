function testMajorCircles()
% Run from HW3. Geometry tolerances allow for rounding of sampled offsets.
[~,~,dominant,major] = HW3(false);
reference = [183 141 84; 337 247 66; 482 341 55; 399 112 46; ...
             279 374 44; 527 199 43; 108 383 33; 130 285 27];
assert(isequal(size(major),size(reference)), 'Expected eight disjoint circles.');
assert(norm(dominant - [279 374 43]) < 3);
for i = 1:size(reference,1)
    d = hypot(major(:,1)-reference(i,1), major(:,2)-reference(i,2));
    assert(nnz(d <= 4 & abs(major(:,3)-reference(i,3)) <= 3) == 1);
    for j = 1:i-1
        assert(norm(major(i,1:2)-major(j,1:2)) >= major(i,3)+major(j,3));
    end
end
disp('Major circles verified.');
end
