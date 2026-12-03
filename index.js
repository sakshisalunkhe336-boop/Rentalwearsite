require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const app = express();

const userRoutes = require("./routes/userRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

// middlewares
app.use(express.json());
app.use(cors({origin: true, credentials: true }));
app.options('*',cors({origin: true, credentials: true}));

// routes
app.use("/api/users", userRoutes);
app.use("/api/auth", userRoutes);
app.use('/api/feedback', feedbackRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

// database connection
const mongoUri = process.env.MONGO_URI || process.env.DB || process.env.MONGODB_URI;
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to database"))
  .catch((err) => console.log("DB Error:", err.message));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Listening on port ${port}...`));