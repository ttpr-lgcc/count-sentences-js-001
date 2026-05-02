'use strict';

let countSentences = function(str) {
  if (!str) return 0;

  let matches = str.match(/[.!?]+/g);
  return matches ? matches.length : 0;
};

module.exports = countSentences;
