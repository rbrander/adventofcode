/*
--- Day 13: Knights of the Dinner Table ---

In years past, the holiday feast with your family hasn't gone so well.
Not everyone gets along! This year, you resolve, will be different. You're
going to find the optimal seating arrangement and avoid all those awkward
conversations.

You start by writing up a list of everyone invited and the amount their
happiness would increase or decrease if they were to find themselves
sitting next to each other person. You have a circular table that will be
just big enough to fit everyone comfortably, and so each person will have
exactly two neighbors.

For example, suppose you have only four attendees planned, and you calculate
heir potential happiness as follows:

Alice would gain 54 happiness units by sitting next to Bob.
Alice would lose 79 happiness units by sitting next to Carol.
Alice would lose 2 happiness units by sitting next to David.
Bob would gain 83 happiness units by sitting next to Alice.
Bob would lose 7 happiness units by sitting next to Carol.
Bob would lose 63 happiness units by sitting next to David.
Carol would lose 62 happiness units by sitting next to Alice.
Carol would gain 60 happiness units by sitting next to Bob.
Carol would gain 55 happiness units by sitting next to David.
David would gain 46 happiness units by sitting next to Alice.
David would lose 7 happiness units by sitting next to Bob.
David would gain 41 happiness units by sitting next to Carol.

Then, if you seat Alice next to David, Alice would lose 2 happiness units
(because David talks so much), but David would gain 46 happiness units
(because Alice is such a good listener), for a total change of 44.

If you continue around the table, you could then seat Bob next to Alice
(Bob gains 83, Alice gains 54). Finally, seat Carol, who sits next to Bob
(Carol gains 60, Bob loses 7) and David (Carol gains 55, David gains 41).
The arrangement looks like this:

     +41 +46
+55   David    -2
Carol       Alice
+60    Bob    +54
     -7  +83
After trying every other seating arrangement in this hypothetical
scenario, you find that this one is the most optimal, with a total change
in happiness of 330.

What is the total change in happiness for the optimal seating arrangement
of the actual guest list?
*/

// const rawdata = require('./data');
const rawdata = require('./testData');
const data = rawdata.split('\n');

// e.g. Alice would gain 38 happiness units by sitting next to George.
const REGEX = /(?<person1>.*) would (?<verb>gain|lose) (?<happiness>\d*) happiness units by sitting next to (?<person2>.*)\./g;

const regexMatches = [...rawdata.matchAll(REGEX)]; // explicitly cast to an array to allow mapping over
const facts = regexMatches.map(({groups}) => ({
  person1: groups.person1,
  person2: groups.person2,
  happiness: (groups.verb === 'lose' ? -1 : +1) * parseInt(groups.happiness)
}));

const distinctPeople = [...facts.reduce((distinctPeople, fact) => new Set([...distinctPeople, fact.person1, fact.person2]), [])];

// combine distintPeople with facts to generate relationships
/* Example:
{
  'Alice': [
    {name: 'Bob', happiness: 54 },
    {name: 'Carol', happiness: -79 },
    {name: 'David', happiness: -2 }
  ]
}
*/
const relationships = distinctPeople.reduce((relationships, person) => {
  const personFacts = facts.filter((fact) => fact.person1 === person);
  return ({
    ...relationships,
    [person]: personFacts
      .map(fact => ({ name: fact.person2, happiness: fact.happiness }))
      .sort((a, b) => b.happiness - a.happiness)
  });
}, {});

// use Minimum Spanning Tree and Prim's algorithm to find the best solution

/*
The algorithm may informally be described as performing the following steps:

- Initialize a tree with a single vertex, chosen arbitrarily from the graph.
- Grow the tree by one edge: of the edges that connect the tree to vertices
  not yet in the tree, find the minimum-weight edge, and transfer it to the tree.
- Repeat step 2 (until all vertices are in the tree).
*/

function Vertex (name) {
  this.name = name;
  this.left = null;
  this.right = null;
  return this;
}
Vertex.prototype.toString = function() {
  return `(${this.name})` + (this.left === null ? '' : this.left.toString());
}

function Edge(person1, sum, person2) {
  this.person1 = person1;
  this.sum = sum;
  this.person2 = person2;
  return this;
};
Edge.prototype.toString = function() {
  const person2Name = typeof this.person2 === 'string' ? `(${this.person2})` : this.person2.toString();
  return `-[${this.sum}]->${person2Name}`;
}

const createEdgesFromRelationships = (relationships) => {
  // each fact has two people and a happiness
  // we need the sum of both sides of the happiness to create an edge

  // iterate over the relationship keys
  const distinctPeople = Object.keys(relationships);
  let edges = [];
  distinctPeople.forEach(person1 => {
    relationships[person1].forEach(({name: person2, happiness: person1happiness}) => {
      const person2happiness = relationships[person2].find(node => node.name === person1).happiness;
      const sum = person1happiness + person2happiness;
      const edgeAlreadyExists = edges.some(edge => (
        (edge.person1 === person2 && edge.person2 === person1) ||
        (edge.person1 === person1 && edge.person2 === person2)
      ));
      if (!edgeAlreadyExists) {
        edges.push(new Edge(person1, sum, person2))
      }
    });
  });
  return edges;
};

const edges = createEdgesFromRelationships(relationships);
// console.log(JSON.stringify(edges, null, 2));
// console.log('num edges:', edges.length);

// TODO: create the tree
/*
- Initialize a tree with a single vertex, chosen arbitrarily from the graph.
- Grow the tree by one edge: of the edges that connect the tree to vertices
  not yet in the tree, find the minimum-weight edge, and transfer it to the tree.
- Repeat step 2 (until all vertices are in the tree).
*/
const findEdge = (person1, person2) => edges.find(edge => edge.person1 == person1 && edge.person2 === person2);
const findEdges = (name, edges) => edges.filter(edge => edge.person1 === name);
const findBestEdge = (name, edges) => {
  const personEdges = findEdges(name, edges)
  const minWeightEdge = personEdges.length > 0 ? personEdges.reduce((bestSum, edge) => (edge.sum > bestSum.sum ? edge : bestSum)) : undefined;
  return minWeightEdge;
}

const addEdge = (vertex, edges) => {
  const minWeightEdge = findBestEdge(vertex.name, edges);
  if (minWeightEdge === undefined) {
    return;
  }

  // connect edge to vertex
  vertex.left = minWeightEdge;
  vertex.left.person1 = vertex;
  // convert the edge names into a vertices
  vertex.left.person2 = new Vertex(vertex.left.person2);
  return vertex.left.person2;
}

// step 1 - Initialize a tree with a single vertex
const startVertex = new Vertex(distinctPeople[0]);

// step 2: find the minimum-weight edge; grow the tree by one edge
let lastVertex;
for (let vertex = startVertex, nextVertex; vertex !== undefined;vertex = nextVertex) {
  nextVertex = addEdge(vertex, edges);
  if (nextVertex !== undefined) {
    lastVertex = nextVertex;
  }
}
// step 3: repeat step 2

// join the last vertex with the start
lastVertex.left = findEdge(startVertex.name, lastVertex.name);
lastVertex.left.person1 = lastVertex;
lastVertex.left.person2 = startVertex.name; // note: the last edge will be a dead end indicated by the left edge vertex being a string instead of a vertex
////////////////////

// calculate total by summing the sums
const sum = (vertex) => {
  const edge = vertex.left;
  if (edge !== null) {
    // exit condition
    if (typeof edge.person2 === 'string') {
      return edge.sum;
    } else {
      return edge.sum + sum(edge.person2)
    }
  }
  return 0;
}
const total = sum(startVertex);

console.log(startVertex.toString());
console.log('total:', total);
