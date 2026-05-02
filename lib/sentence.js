'use strict';

const countSentences = function(sentences){
      const count=sentences.match(/[.!?]/g);
      return (count)?count.length:0;
};

let string='Mauris auctor lacus! Sed pulvinar enim ac velit cursus cursus? Class aptent taciti.';
console.log(countSentences(string));

module.exports = countSentences;
