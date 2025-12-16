const parseRotation = (rotation) => ({
  direction: rotation[0],
  amount: Number(rotation.slice(1)),
});

module.exports = {
  parseRotation,
};
