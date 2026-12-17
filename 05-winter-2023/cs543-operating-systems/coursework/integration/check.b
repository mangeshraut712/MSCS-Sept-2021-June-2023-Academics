implement Check;

include "sys.m";
include "draw.m";
sys: Sys;

Check: module
{
	init: fn(nil: ref Draw->Context, nil: list of string);
};

ctl(value: string, expected: int)
{
	path := sys->sprint("#p/%d/ctl", sys->pctl(0, nil));
	fd := sys->open(path, Sys->OWRITE);
	if(fd == nil){
		sys->print("FAIL opening %s: %r\n", path);
		return;
	}
	accepted := sys->fprint(fd, "quantum %s", value) > 0;
	if(accepted != expected)
		sys->print("FAIL quantum %s: %d\n", value, accepted);
	else
		sys->print("quantum %s accepted=%d\n", value, accepted);
}

worker(done: chan of int, seed: int)
{
	total := 0;
	for(i := 0; i < 3000; i++){
		n := 1 << ((i + seed) % 14);
		block := array[n] of byte;
		block[n-1] = byte (i % 251);
		total += int block[n-1];
	}
	done <-= total;
}

init(nil: ref Draw->Context, nil: list of string)
{
	sys = load Sys Sys->PATH;
	ctl("1", 1);
	ctl("9000", 1);
	ctl("0", 0);
	ctl("-1", 0);
	ctl("9001", 0);
	ctl("3x", 0);
	ctl("8999", 1);
	ctl("4294967297", 0);
	ctl("100", 1);
	done := chan of int;
	for(i := 0; i < 4; i++)
		spawn worker(done, i);
	total := 0;
	for(i = 0; i < 4; i++)
		total += <-done;
	sys->print("workers total=%d\n", total);
}
