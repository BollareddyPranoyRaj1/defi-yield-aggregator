const express = require("express");

const router = express.Router();

const { client } = require("../../services/redisClient");

const chains = ["ethereum","polygon","arbitrum"];

router.get("/", async (req,res)=>{

  const { chains:queryChains, minAPY } = req.query;

  const selectedChains = queryChains ? queryChains.split(",") : chains;

  let opportunities = [];

  for(const chain of selectedChains){

    const data = await client.get(`yields:${chain}`);

    if(!data) continue;

    const parsed = JSON.parse(data);

    const arr = [
      ...parsed["aave-v3"],
      ...parsed["uniswap-v3"],
      ...parsed["curve"]
    ];

    opportunities.push(...arr);
  }

  if(minAPY){
    opportunities = opportunities.filter(o => o.apy >= Number(minAPY));
  }

  res.json({ opportunities });

});


router.get("/best", async (req,res)=>{

  const { asset } = req.query;

  let best = null;

  for(const chain of chains){

    const data = await client.get(`yields:${chain}`);

    if(!data) continue;

    const parsed = JSON.parse(data);

    const arr = [
      ...parsed["aave-v3"],
      ...parsed["uniswap-v3"],
      ...parsed["curve"]
    ];

    arr.forEach(o=>{

      if(o.asset === asset){

        if(!best || o.apy > best.apy){
          best = o;
        }

      }

    });

  }

  res.json(best);

});

module.exports = router;