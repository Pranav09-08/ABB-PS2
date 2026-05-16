const express = require('express');
const axios = require('axios');
const app = express();

app.get('/pay', async (req, res) => {
  console.log(JSON.stringify({
  service: "payment-service",
  event: "payment_processed",
  timestamp: new Date().toISOString()
}));

await axios.post('http://host.docker.internal:9200/logs/_doc', {
  service: "payment-service",
  event: "payment_processed",
  timestamp: new Date().toISOString()
});

  res.send("Payment Success 💳");
});

app.listen(3002, () => {
  console.log("Payment service running on 3002");
});