'use strict';


const countSentences = function(sentences){
  
  let count = 0;
  
  for (let i = 0; i < sentences.length; i++) {
    const char = sentences[i];

  
    if (char === "." || char === "?" || char === "!") {
      
      if (
        i === 0 ||
        (sentences[i - 1] !== "." &&
         sentences[i - 1] !== "?" &&
         sentences[i - 1] !== "!")
      ) {
        count++;
      }
    }
  }

  return count; 
};


module.exports = countSentences;
