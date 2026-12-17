function verifyNative(output)
% Run the desktop MATLAB check, including native MPEG-4 exports.
assert(~exist('OCTAVE_VERSION','builtin'), 'Use verifyCourse(''octave'') in GNU Octave.');
if nargin < 1, output = ''; end
verifyCourse('native',output);
end
