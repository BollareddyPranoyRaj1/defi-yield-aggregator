async function fetchCurve(chain) {

  const data = [
    {
      protocol: "curve",
      chain: chain,
      asset: "DAI",
      type: "liquidity",
      apy: Math.random() * 8 + 2,
      tvl: 3000000,
      poolAddress: "0xcurve",
      lastUpdated: new Date().toISOString()
    }
  ];

  return data;
}

module.exports = fetchCurve;