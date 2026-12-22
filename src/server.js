const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const chatRoutes = require("./routes/chatRoutes");
const stationRoutes = require("./routes/stationRoutes");
const journeyMemoryRoutes = require("./routes/journeyMemoryRoutes");
const journeyBuddyRoutes = require("./routes/journeyBuddyRoutes");
const languageRoutes = require("./routes/languageRoutes");
const silentModeRoutes = require("./routes/silentModeRoutes");
const lostBelongingRoutes = require("./routes/lostBelongingRoutes");



const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Rail Smart GPT 3.0 Backend is Running!");
});

app.use("/api/chat", chatRoutes);
app.use("/api/station", stationRoutes);
app.use("/api/memory", journeyMemoryRoutes);
app.use("/api/buddy", journeyBuddyRoutes);
app.use("/api/language", languageRoutes);
app.use("/api/silent", silentModeRoutes);
app.use("/api/lost", lostBelongingRoutes);
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Rail Smart GPT server running on port ${PORT}`);
  });
});