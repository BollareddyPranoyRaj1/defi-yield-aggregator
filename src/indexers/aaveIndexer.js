const axios = require("axios");

async function fetchAave(chain) {

  try {

    const data = [
      {
        protocol: "aave-v3",
        chain: chain,
        asset: "USDC",
        type: "lending",
        apy: Math.random() * 10 + 2,
        tvl: 5000000,
        poolAddress: "0xaavepool",
        lastUpdated: new Date().toISOString()
      }
    ];

    return data;

  } catch (err) {
    console.log("Aave fetch error:", err.message);
    return [];
  }
}

module.exports = fetchAave;