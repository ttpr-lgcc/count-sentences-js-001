'use strict';

const countSentences = function(sentences){
  let match = sentences.match(/[.!?]/g);
  return match ? match.length : 0;

};

module.exports = countSentences;
