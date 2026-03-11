require("dotenv").config();

const fs = require("fs");
const cron = require("node-cron");

const { client, connectRedis } = require("./redisClient");

const chains = require("../utils/chains");

const fetchAave = require("../indexers/aaveIndexer");
const fetchUniswap = require("../indexers/uniswapIndexer");
const fetchCurve = require("../indexers/curveIndexer");

async function syncData() {

  await connectRedis();

  const result = {};

  for (const chain of chains) {

    const aave = await fetchAave(chain);
    const uni = await fetchUniswap(chain);
    const curve = await fetchCurve(chain);

    const data = {
      "aave-v3": aave,
      "uniswap-v3": uni,
      "curve": curve,
      lastSync: new Date().toISOString()
    };

    await client.set(`yields:${chain}`, JSON.stringify(data), {
      EX: 300
    });

    result[chain] = data;
  }

  fs.writeFileSync(
    "./data/yields_cache.json",
    JSON.stringify(result, null, 2)
  );

  console.log("Sync completed");
}

cron.schedule("*/5 * * * *", syncData);

syncData();