const splitString = (input, chunkLength) =>
  input.split("").reduce((acc, curr, index) => {
    const isNewChunk = index % chunkLength === 0;
    if (isNewChunk) acc.push(curr);
    else acc[acc.length - 1] += curr;
    return acc;
  }, []);

// check character by character to ensure they match with the exception of a question mark, which is a wildcard
const doStringsMatch = (str1, str2) => {
  const minLength = Math.min(str1.length, str2.length);
  let stringsMatch = true; // assume true until proven otherwise
  for (let i = 0; i < minLength; i++) {
    const char1 = str1[i];
    const char2 = str2[i];
    const hasWildcard = char1 === "?" || char2 === "?";
    const charsEqual = char1 === char2;
    const isValid = hasWildcard || charsEqual;
    if (!isValid) {
      stringsMatch = false;
      break;
    }
  }
  return stringsMatch;
};

const getFewestInstructions = (word) => {
  for (
    let instructionLength = 1;
    instructionLength <= word.length;
    instructionLength++
  ) {
    const splitWords = splitString(word, instructionLength);
    if (splitWords.length <= 1) return instructionLength; // reached the end
    let hasCollision = false;
    for (let i = 0; i < splitWords.length - 1 && !hasCollision; i++) {
      for (let j = i + 1; j < splitWords.length; j++) {
        const areStringsMatching = doStringsMatch(splitWords[i], splitWords[j]);
        if (!areStringsMatching) {
          hasCollision = true;
          break;
        }
      }
    }
    if (!hasCollision) return instructionLength;
  }
};

module.exports = { splitString, doStringsMatch, getFewestInstructions };
