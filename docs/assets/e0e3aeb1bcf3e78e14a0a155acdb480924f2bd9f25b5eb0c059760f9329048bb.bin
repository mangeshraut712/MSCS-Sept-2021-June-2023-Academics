import java.util.*;
import java.util.stream.IntStream;

class Node {
    int value;
    Node left, right;
    Node(int key) { value = key; }
}

class BST {
    static final Random RAND = new Random(502);
    private Node root;
    Node getRoot() { return root; }

    static BST randomTree(int n) {
        var keys = new ArrayList<>(IntStream.range(0, n).boxed().toList());
        Collections.shuffle(keys, RAND);
        BST tree = new BST();
        keys.forEach(tree::insert);
        return tree;
    }

    boolean find(int key) {
        Node p = root;
        while (p != null && p.value != key)
            p = key < p.value ? p.left : p.right;
        return p != null;
    }

    int min() { return smallest(root); }
    private int smallest(Node p) {
        if (p == null) throw new NoSuchElementException();
        while (p.left != null) p = p.left;
        return p.value;
    }

    int height() { return depth(root); }
    private int depth(Node p) {
        return p == null ? -1 : 1 + Math.max(depth(p.left), depth(p.right));
    }

    void insert(int key) { root = update(root, key, true); }
    void delete_from_tree(int key) { root = update(root, key, false); }

    private Node update(Node p, int key, boolean keep) {
        if (p == null) return keep ? new Node(key) : null;
        if (key < p.value) p.left = update(p.left, key, keep);
        else if (key > p.value) p.right = update(p.right, key, keep);
        else if (!keep) {
            if (p.left == null) return p.right;
            if (p.right == null) return p.left;
            p.value = smallest(p.right);
            p.right = update(p.right, p.value, false);
        }
        return p;
    }
}
