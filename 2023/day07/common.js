const CARD_RANK = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];

const HAND_VALUES = [
  'five-of-a-kind',
  'four-of-a-kind',
  'full-house',
  'three-of-a-kind',
  'two-pair',
  'one-pair',
  'high-card'
];

const compareCard = (a, b) => (
  CARD_RANK.findIndex((card) => card === a) -
  CARD_RANK.findIndex((card) => card === b)
);

const compareHand = (a, b) => {
  for (let i = 0; i < a.length; i++) {
    if (compareCard(a[i], b[i]) !== 0) {
      return compareCard(a[i], b[i]);
    }
  }
}

const compareHandValue = (a, b) => (
  HAND_VALUES.findIndex((value) => value === a) -
  HAND_VALUES.findIndex((value) => value === b)
)

const getHandValue = (handInput) => {
  const hand = handInput.split('').sort(compareCard);
  // create a distribution object (key = char, value = count of occurances)
  const distribution = hand.reduce((distribution, card) =>
      ({ ...distribution, [card]: (distribution?.[card] ?? 0) + 1 })
  , {});
  const distributionRanked = Object.entries(distribution).sort((a, b) => b[1]-a[1])
  const highestCount = distributionRanked[0][1];
  switch (highestCount) {
    case 5:
      return 'five-of-a-kind';
    case 4:
      return 'four-of-a-kind';
    case 3: {
      // check if it is a three-of-a-kind or a full-house
      const secondHighestCount = distributionRanked[1][1];
      const hasFullHouse = secondHighestCount >= 2;
      return hasFullHouse ? 'full-house' : 'three-of-a-kind';
    }
    case 2: {
      // check if it is a two-pair or one-pair
      const secondHighestCount = distributionRanked[1][1];
      const hasTwoPair = secondHighestCount >= 2;
      return hasTwoPair ? 'two-pair' : 'one-pair';
    }
    case 1:
    default:
      return 'high-card';
  }
}

const parseData = (data) => {
  return data.split('\n').map(line => {
    const [ hand, bidValue ] = line.split(/\s+/);
    return { hand, bid: Number(bidValue), handValue: getHandValue(hand) };
  })
  /// sort by campareHand(hand), then by handValue
  .sort((a, b) => compareHand(b.hand, a.hand))
  .sort((a, b) => compareHandValue(b.handValue, a.handValue));
}

const getWinnings = (parsedData) =>
  parsedData.reduce((sum, { bid }, index) => sum + bid * (index + 1), 0);

module.exports = {
  compareCard,
  compareHand,
  parseData,
  getWinnings,
  getHandValue,
};
