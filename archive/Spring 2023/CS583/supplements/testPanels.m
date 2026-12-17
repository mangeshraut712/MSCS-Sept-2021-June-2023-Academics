% Run on a temporary copy of HW5 in a fresh Octave session.
set(0,'defaultfigurevisible','off');
[a,y,v] = HW5(true);
truth = strncmp({v.name}', 'pos-', 4);
assert(isequal(round(3.5*a),[210,324]));
names = {'Grayscale','Gradient'};
labels = {'Correct car','Correct non-car','Missed car','False positive'};
for k = 1:2
    fig = findall(0,'type','figure','name',names{k});
    assert(numel(fig)==1);
    axesList = findall(fig,'type','axes');
    assert(numel(axesList)==4);
    for panel = 1:4
        selected = find((y(:,k)==truth)==(panel<=2) & truth==mod(panel,2),1);
        name = labels{panel};
        if isempty(selected), name = [name ' (none)']; end
        matched = axesList(arrayfun(@(ax) strcmp(get(get(ax,'title'),'string'),name),axesList));
        assert(numel(matched)==1);
        displayed = findall(matched,'type','image');
        if isempty(selected)
            assert(isempty(displayed));
        else
            expected = imread(fullfile('CarData','TrainImages',v(selected).name));
            assert(numel(displayed)==1 && isequal(get(displayed,'cdata'),expected));
        end
        fprintf('PASS %s %s\n',names{k},name);
    end
end
