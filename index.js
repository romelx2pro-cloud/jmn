const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
app.use(cors());
app.use(bodyParser.json());
const port = 3000;
const users = ["a", "b", "c"];
app.get("/", (req, res) => {
  const fruit = {
    product: "ada",
    price: 220,
  };
  res.send(fruit);
});
// app.get("/fruits/banana", (req, res) => {
//   res.send({ fruit: "banana", qty: 1000, price: 10000 });
// });
app.get("/users/:id", (req, res) => {
  const { id } = req.params;
  const name = users[id];
  console.log(req.params);
  res.send({ id, name });
});
app.post("/addUser", (req, res) => {
  console.log("post req sent");
  console.log(req.body);
});
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
