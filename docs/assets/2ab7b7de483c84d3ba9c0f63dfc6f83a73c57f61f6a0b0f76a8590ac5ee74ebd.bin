import java.util.*;
public class LargeSort {
 public static void main(String[] args) {
  int[] sample=new Random(502).ints(131072).toArray();
  int[] expected=sample.clone();
  Arrays.sort(expected);
  int[] a=sample.clone();
  insertionSort.insertionsort(a,a.length);
  if(!Arrays.equals(a,expected)) throw new AssertionError("insertion");
  System.out.println("insertion 131072 matched");
  a=sample.clone();
  bubbleSort.bubblesort(a,a.length);
  if(!Arrays.equals(a,expected)) throw new AssertionError("bubble");
  System.out.println("bubble 131072 matched");
 }
}
