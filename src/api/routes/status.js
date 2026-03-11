const express = require("express");

const router = express.Router();

const { client } = require("../../services/redisClient");

const chains = ["ethereum","polygon","arbitrum"];

router.get("/status", async (req,res)=>{

  const result = {};

  for(const chain of chains){

    const data = await client.get(`yields:${chain}`);

    if(data){

      const parsed = JSON.parse(data);

      result[chain] = {
        lastSync: parsed.lastSync,
        status: "ok"
      };

    }

  }

  res.status(200).json(result);

});

module.exports = router;