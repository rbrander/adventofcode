const WAYPOINTS = "roygbv".split("");

const parseData = (data) => data.split("");

const getDistance = (curr, next) => {
  const nextIndex = WAYPOINTS.indexOf(next);
  const currIndex = WAYPOINTS.indexOf(curr);
  if (currIndex < nextIndex) return nextIndex - currIndex;
  return WAYPOINTS.length - currIndex + nextIndex;
};

module.exports = {
  WAYPOINTS,
  parseData,
  getDistance,
};
