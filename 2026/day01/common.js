const parseData = (data) => {
    // data is a string of numbers delimited by newline
    if (typeof data != 'string' || data.trim().length === 0)
        throw new Error("invalid data to parse")

    const numbers = data.split('\n').map(Number)
    return numbers
}

// accepts an array of integers and returns a Map using integers as key and frequency count as value
const makeFrequencyMap = (numbers) => {
    const frequencyMap = new Map();
    for (const number of numbers) {
        const count = (frequencyMap.get(number) ?? 0) + 1;
        frequencyMap.set(number, count);
    }
    return frequencyMap;
}

module.exports = {
    parseData,
    makeFrequencyMap
}
