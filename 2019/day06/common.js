// given a string with line breaks for each record;
// returns a 2d array
// e.g. 'COM)B\nB)C'yields [['COM', 'B'], ['B', 'C']]
const loadData = (dataAsString) => {
  const lines = dataAsString.split("\n");
  const records = lines.map((line) => line.trim().split(")"));
  return records;
};

class Node {
  parent = undefined;
  object = undefined;
  orbits = [];
  constructor(object) {
    this.object = object;
  }
  addObjectToOrbit(object) {
    this.orbits.push(new Node(object));
  }
}
let orphanCount = 0;
const getNumStepsToCOM = (node, nodeLookup, numSteps = 0) => {
  // console.log("node:", node.object, "numSteps:", numSteps);
  if (node.object === "COM") return numSteps; // arrived at COM
  if (node.parent === undefined) {
    console.log("orphan", ++orphanCount, node.object);
    return numSteps; // orphan node
  }
  return getNumStepsToCOM(
    nodeLookup.get(node.parent),
    nodeLookup,
    numSteps + 1
  );
};

const fillinOrbits = (node, nodeLookup) => {
  if (node.orbits.length === 0) return node;
  for (let i = 0; i < node.orbits.length; i++) {
    const currOrbitObject = node.orbits[i];
    if (typeof currOrbitObject === "string") {
      node.orbits[i] = fillinOrbits(
        nodeLookup.get(currOrbitObject),
        nodeLookup
      );
    }
  }
  return node;
};

const getNumStepsToDestination = (currNode, destination, numSteps = 0) => {
  console.log("getNumStepsToDestination", currNode.object);
  // exit condition
  const foundDestination = currNode.object === destination;
  if (foundDestination) return numSteps - 1;
  // bounds condition
  const isDeadEnd =
    currNode.parent === undefined || currNode.orbits.length === 0;
  if (isDeadEnd) return 0;

  // traverse up
  const numStepsUp = getNumStepsToDestination(
    currNode.parent,
    destination,
    numSteps + 1
  );
  if (numStepsUp > 0) return numStepsUp;

  // traverse down
  const childSteps = currNode.orbits.map((child) =>
    getNumStepsToDestination(child, destination, numSteps + 1)
  );
  const sum = childSteps.reduce((sum, curr) => sum + curr);
  return sum;
};

module.exports = {
  loadData,
  Node,
  getNumStepsToCOM,
  fillinOrbits,
  getNumStepsToDestination,
};
