'use strict';

const countSentences = function(sentences){
  var count = 0;
  for(const char of sentences)
  {
    if (char == "." || char == "!" || char =="?")
    {
      count ++;
    }
  }
  return count;
};

module.exports = countSentences;
