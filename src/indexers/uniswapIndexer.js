async function fetchUniswap(chain) {

  const data = [
    {
      protocol: "uniswap-v3",
      chain: chain,
      asset: "ETH",
      type: "liquidity",
      apy: Math.random() * 12 + 3,
      tvl: 9000000,
      poolAddress: "0xuniswap",
      lastUpdated: new Date().toISOString()
    }
  ];

  return data;
}

module.exports = fetchUniswap;