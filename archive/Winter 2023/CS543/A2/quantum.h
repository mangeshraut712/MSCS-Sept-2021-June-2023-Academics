/* Prog.flags bits 0..5 are reserved by the upstream interp.h. */
enum {
	MIN_QUANTUM = 1,
	MAX_QUANTUM = 9000,
	Ptimesliceflag = 1<<6,
};
