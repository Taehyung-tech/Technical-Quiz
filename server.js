const express = require("express");
const cors = require("cors");
const quizRoutes = require("./routes/quizRoutes");

const app = express();
const PORT = 5175;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api", quizRoutes);

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
