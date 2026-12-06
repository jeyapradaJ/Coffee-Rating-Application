
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const coffeeRoutes = require("./routes/coffeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Connect coffee API routes
app.use("/api/coffees", coffeeRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch(err => console.log("MongoDB Error:", err));

app.get("/", (req, res) => {
    res.send("Coffee Rating Application Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
