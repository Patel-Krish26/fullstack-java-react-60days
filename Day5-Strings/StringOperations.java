import java.util.*;

public class StringOperations {

    public static void main(String[] args) {
    
        Scanner sc = new Scanner(System.in);

        /**
        
        String str = sc.nextLine();
        String rev = "";

        for (int i = str.length() - 1; i >= 0; i--){
            rev = rev + str.charAt(i);
        }
        System.out.print(rev);


        new-----------------------

        String str = sc.nextLine();
        int c = 0;
        for(int i = 0; i <= str.length()-1; i++){
            if (str.charAt(i) == 'a' ||  str.charAt(i) == 'e' || str.charAt(i) == 'i'){
                c++;
            }
            
        }
        System.out.print(c);

        new-------------------------------------
        



                    String str1 = sc.nextLine();
            String str2 = sc.nextLine();

            int[] freq = new int[26];

            for(char ch : str1.toCharArray()){
                freq[ch - 'a']++;
            }

            for(char ch : str2.toCharArray()){
                freq[ch - 'a']--;

                if (freq[ch - 'a'] < 0) {
                    System.out.println("Not Anagram");
                    return;
                }
            }

            // ? ONLY ADD THIS PART
            for(int i = 0; i < 26; i++){
                if(freq[i] != 0){
                    System.out.println("Not Anagram");
                    return;
                }
            }

            System.out.println("Anagram");
        
        




            new---------------------------------------------------------------
        
        String str1 = sc.nextLine();
        String str2 = sc.nextLine();

        char[] a = str1.toCharArray();
        char[] b = str2.toCharArray();

        Arrays.sort(a);
        Arrays.sort(b);


        String s1 = new String(a);
        String s2 = new String(b);

       if(s1.equals(s2){
           System.out.print("anagram");
       }

        
        
        String str = "h e _ l l o \t w o \n r l d";

        str = str.replaceAll("\\s", ""); 

        System.out.print(str);
        


        new--------------------------------
        

        System.out.print("Enter a sentence: ");
            String sentence = sc.nextLine();

            System.out.print("Enter word to search: ");
            String word = sc.nextLine();

            if (sentence.toLowerCase().contains(word.toLowerCase())) {
                System.out.println("Word '" + word + "' FOUND in the sentence!");
            } else {
                System.out.println("Word '" + word + "' NOT found.");
            }


        **/

        String str = sc.nextLine();
        StringBuilder sb = new StringBuilder();

        for(char ch: str.toCharArray()){
            if(!Character.isWhitespace(ch)){
                sb.append(ch);
            }
        }
        System.out.print(sb);

    }
}