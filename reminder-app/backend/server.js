const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());
app.use(require("cors")());

const FILE = "./reminders.json";

// 🔥 AUTO CREATE FILE IF NOT EXISTS
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify([]));
}

app.post("/add", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
  data.push(req.body);
  fs.writeFileSync(FILE, JSON.stringify(data));
  res.send({ status: "saved" });
});

app.get("/all", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
  res.send(data);
});

app.listen(3000, () => console.log("Server running on 3000"));


