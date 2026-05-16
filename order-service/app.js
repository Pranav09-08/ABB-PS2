const express = require('express');
const axios = require('axios');
const app = express();

app.get('/', async (req, res) => {
 console.log(JSON.stringify({
  service: "order-service",
  event: "order_received",
  timestamp: new Date().toISOString()
}));

await axios.post('http://host.docker.internal:9200/logs/_doc', {
  service: "order-service",
  event: "calling_payment",
  timestamp: new Date().toISOString()
});

  try {
    console.log(JSON.stringify({
  service: "order-service",
  event: "calling_payment",
  timestamp: new Date().toISOString()
}));
    const payment = await axios.get('http://payment-service:3002/pay');
    res.send("Order Service → " + payment.data);
  } catch (err) {
    res.send("Order failed");
  }
});

app.listen(3001, () => {
  console.log("Order service running on 3001");
});