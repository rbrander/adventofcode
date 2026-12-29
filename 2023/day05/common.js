// converts "  41 48 83 86 17  " into [41, 48, 83, 86, 17]
const numsFromString = (numStr) => Array.from(numStr.matchAll(/\d+/g)).map(match => Number(match[0]));

class Range {
  constructor(destinationStart, sourceStart, rangeLength) {
    this.destinationStart = destinationStart;
    this.sourceStart = sourceStart;
    this.rangeLength = rangeLength;
  }
  isInRange(value) {
    return value >= this.sourceStart && value < this.sourceStart + this.rangeLength
  }
  convert(source) {
    // assumes source is in range
    return this.destinationStart + (source - this.sourceStart);
  }
}

const parseData = (data) => {
  const sections = data.split('\n\n').reduce((sections, line) => {
    // line example: "seed-to-soil map:\n50 98 2\n52 50 48"
    const [key, value] = line.split(':');
    // split value on each new line, then create arrays of numbers from them
    // numbers = [[50, 98, 2], [52, 50, 48]]
    const numbers = value.trim().split('\n').map(numsFromString);
    return ({...sections, [key]: numbers});
  }, {});
  // Go through each of the sections, flatten seeds, and for all others convert to Ranges
  for (let sectionName in sections) {
    if (sectionName === 'seeds') {
      sections['seeds'] = sections['seeds'].flat();
    } else {
      // convert arrays to Ranges
      sections[sectionName] = sections[sectionName].map(([dest, source, range]) => new Range(dest, source, range));
    }
  }

  /* sample sections:
  {
    seeds: [ 79, 14, 55, 13 ],
    'seed-to-soil map': [ [ 50, 98, 2 ], [ 52, 50, 48 ] ],
    'soil-to-fertilizer map': [ [ 0, 15, 37 ], [ 37, 52, 2 ], [ 39, 0, 15 ] ],
    'fertilizer-to-water map': [ [ 49, 53, 8 ], [ 0, 11, 42 ], [ 42, 0, 7 ], [ 57, 7, 4 ] ],
    'water-to-light map': [ [ 88, 18, 7 ], [ 18, 25, 70 ] ],
    'light-to-temperature map': [ [ 45, 77, 23 ], [ 81, 45, 19 ], [ 68, 64, 13 ] ],
    'temperature-to-humidity map': [ [ 0, 69, 1 ], [ 1, 0, 69 ] ],
    'humidity-to-location map': [ [ 60, 56, 37 ], [ 56, 93, 4 ] ]
  }
  */
  return sections;
}

// value can be a seed or an output from another applyMap
// map is an array of ranges
const applyMap = (value, map) => {
  // find the range that value falls in, then convert it
  const range = map.find(range => range.isInRange(value))
  return range !== undefined ? range.convert(value) : value;
}

module.exports = {
  parseData,
  applyMap
}
