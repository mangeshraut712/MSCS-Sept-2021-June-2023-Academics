// Adapted from Week3Meet_Template.docx. See COURSEWORK.md for corrections.
/*******************************
 * WordScramble.java, Scrambles a given word
 * @author Tammy Pirmann
 * @version 20210407
 *******************************/
public class WordScramble {
  private String solution;
  //constructor
  public WordScramble() {
    solution = "NA";
  }
  //Setter
  public void setSolution(String str){
    solution = str.toUpperCase();
  }
  //Scrambles the solution String
  public String scramble(String str){
    setSolution(str);
    String mix = solution; // No vowel leaves the original order before reversal.
    int a = solution.indexOf("A");
    if (a >= 0) {
      mix = solution.substring(a).concat(solution.substring(0,a));
    }
    int e = solution.indexOf("E");
    if (e >= 0) {
      mix = solution.substring(e).concat(solution.substring(0,e));
    }
    int i = solution.indexOf("I");
    if (i >= 0) {
      mix = solution.substring(i).concat(solution.substring(0,i));
    }
    int oh = solution.indexOf("O");
    if (oh >= 0) {
      mix = solution.substring(oh).concat(solution.substring(0,oh));
    }
    int u = solution.indexOf("U");
    if (u >= 0) {
      mix = solution.substring(u).concat(solution.substring(0,u));
    }
    //reverse it in case it still looks like the original word
    return reverse(mix);
  }
  //helper method to reverse the scrambled string
  private String reverse(String str){
    //base case
    if (str.isEmpty()){
      return str;
    }
    //Recursive call
    return reverse(str.substring(1)) + str.charAt(0);
  }
}
