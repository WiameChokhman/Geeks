const express = require("express");
const greetingRouter = require("./routes/greeting");

const app = express();
const PORT = 3000;

// Middleware to parse URL-encoded form data (req.body)
app.use(express.urlencoded({ extended: true }));

// Mount the router
app.use("/", greetingRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});