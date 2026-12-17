function [seam, cost] = optimalSeam(energy)
% Dynamic programming. Each path moves at most one column per row.
[h, w] = size(energy);
cumulative = double(energy);
for row = 2:h
    prev = [Inf, cumulative(row-1,:), Inf];
    cumulative(row,:) = cumulative(row,:) + ...
        min(min(prev(1:w), prev(2:w+1)), prev(3:w+2));
end
seam = zeros(h,1);
[cost, seam(h)] = min(cumulative(h,:));
for row = h-1:-1:1
    columns = max(1,seam(row+1)-1):min(w,seam(row+1)+1);
    [~, offset] = min(cumulative(row,columns));
    seam(row) = columns(offset);
end
end
