/*
--- Part Two ---

Everyone will starve if you only plant such a small number of seeds. Re-reading the almanac, it looks like the seeds: line actually describes ranges of seed numbers.

The values on the initial seeds: line come in pairs. Within each pair, the first value is the start of the range and the second value is the length of the range. So, in the first line of the example above:

seeds: 79 14 55 13

This line describes two ranges of seed numbers to be planted in the garden. The first range starts with seed number 79 and contains 14 values: 79, 80, ..., 91, 92. The second range starts with seed number 55 and contains 13 values: 55, 56, ..., 66, 67.

Now, rather than considering four seed numbers, you need to consider a total of 27 seed numbers.

In the above example, the lowest location number can be obtained from seed number 82, which corresponds to soil 84, fertilizer 84, water 84, light 77, temperature 45, humidity 46, and location 46. So, the lowest location number is 46.

Consider all of the initial seed numbers listed in the ranges on the first line of the almanac. What is the lowest location number that corresponds to any of the initial seed numbers?
*/

const common = require('./common.js');
const data = require('./data.js')
// const data = require('./testData.js')
const sections = common.parseData(data);

const MAP_ORDER = ['seed', 'soil', 'fertilizer', 'water', 'light', 'temperature', 'humidity', 'location'];
const applyMaps = (seed) => {
  let source = seed;
  // apply all the maps in order
  for (let i = 0; i < MAP_ORDER.length - 1; i++) {
    const from = MAP_ORDER[i];
    const to = MAP_ORDER[i+1];
    const mapName = `${from}-to-${to} map`;
    const map = sections[mapName];
    source = common.applyMap(source, map);
  }
  return source;
};

// use seed values as ranges to get actual seed values
const seedPairs = sections.seeds.reduce((pairs, current, index, array) => {
  if (index % 2 === 0) {
    pairs.push([current, array[index + 1]]);
  }
  return pairs;
}, []);


let lowestLocation;
for (let i = 0; i < seedPairs.length; i++) {
  const seedPair = seedPairs[i];
  const [ start, length ] = seedPair;
  for (let seed = start; seed < start + length; seed++) {
    const location = applyMaps(seed);
    if (lowestLocation === undefined || lowestLocation > location) {
      lowestLocation = location;
    }
  }
}
console.log('lowest location:', lowestLocation);
/*
Having issues; taking too long. This is because there is a more efficient way.
I think interval-tree can help:
https://en.wikipedia.org/wiki/Interval_tree#With_an_interval
https://www.dgp.toronto.edu/public_user/JamesStewart/378notes/22intervals/

*/