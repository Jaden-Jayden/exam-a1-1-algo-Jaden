function concatWord (word1, word2) {
	
   let text = "Hello world"
   for (let x of concatWord){
    text += concatWord[x] + "";
   }
}

console.log(concatWord("Hello", " world")); // "Hello world"
concatWord("My name is", "...Jackson"); // "My name is...Jackson"
