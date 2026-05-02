"use strict";

const countSentences = function (sentences) {
  let count = 0;
  for (let chr of sentences) {
    if (chr == "." || chr == "?" || chr == "!") count++;
  }
  return count;
};

const c = countSentences(
  "Mauris auctor lacus! Sed pulvinar enim ac velit cursus cursus? Class aptent taciti.",
);

console.log(c);

module.exports = countSentences;
