'use strict';

const countSentences = function(sentences){
  // Add code here...
  let endOfSenteceSymbol = [".", "?", "!"]
  let sentenceCount = 0;
  for (const letter of sentences){
    if(endOfSenteceSymbol.includes(letter)) {
      sentenceCount++;
    }
  }
  return sentenceCount;
  
};

module.exports = countSentences;

console.log(countSentences("JavaScript has many testing frameworks. Some popular ones are Mocha and Jasmine."))
console.log(countSentences("Morbi gravida purus diam? Non lacinia velit scelerisque at? Tempus libero sed?"))


