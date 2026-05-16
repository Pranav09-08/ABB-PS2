const express = require('express');
const axios = require('axios');
const app = express();

app.get('/order', async (req, res) => {
  try {
    console.log(JSON.stringify({
  service: "api-gateway",
  event: "request_received",
  timestamp: new Date().toISOString()
}));

await axios.post('http://host.docker.internal:9200/logs/_doc', {
  service: "Gateway",
  event: "request_received",
  timestamp: new Date().toISOString()
});


    const response = await axios.get('http://order-service:3001/');
    res.send("API → " + response.data);
  } catch (err) {
    res.send("Error calling order service");
  }
});

app.listen(3000, () => {
  console.log("API Gateway running on 3000");
});