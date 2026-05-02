'use strict';

const countSentences = function(sentences){
  if(typeof(sentences) !== 'string' || sentences === ""){
    return 0
  }

  // matches runs of a non-punctuation content followed by sentence-ending punctuation
  const matches = sentences.match(/[^.!?]+[.!?]+/g);

  return matches ? matches.length : 0;
};

console.log(countSentences("!!!")); //0
console.log(countSentences("This is a sentence. Is this a sentence? This is a sentence!!!")); //0

module.exports = countSentences;
