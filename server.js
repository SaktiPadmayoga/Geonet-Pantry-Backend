// Import express
const express = require("express");
const app = express();

// Middleware untuk parsing JSON
app.use(express.json());

// Route default
app.get("/", (req, res) => {
  res.send("Hello Express Backend!");
});

// Jalankan server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
