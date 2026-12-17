class PipeCheck {
    static Pipe pipe(int mask, int bit) {
        return (mask & bit) == 0 ? new PipeList() : new PipeQueue();
    }

    public static void main(String[] args) throws Exception {
        int mask = Integer.parseInt(args[0]);
        new MasterControl().start(pipe(mask, 1), pipe(mask, 2), pipe(mask, 4));
    }
}
