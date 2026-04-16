const express = require("express");
const mongoose = require("mongoose");

const app = express();

// IMPORTANT: read form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB connection (with retry fix)
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://mongo:27017/testdb");
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("Mongo error, retrying in 5 seconds...", err.message);
    setTimeout(connectDB, 5000);
  }
};

connectDB();

// Schema
const NameSchema = new mongoose.Schema({
  name: String
});

const Name = mongoose.model("Name", NameSchema);

// HOME PAGE (FORM UI)
app.get("/", (req, res) => {
  res.send(`
    <h2>Enter Name</h2>
    <form action="/name" method="POST">
      <input name="name" placeholder="Enter name" required />
      <button type="submit">Save</button>
    </form>
  `);
});

// SAVE NAME TO MONGO
app.post("/name", async (req, res) => {
  try {
    const data = new Name({ name: req.body.name });
    await data.save();
    res.send("Name saved successfully!");
  } catch (err) {
    res.send("Error saving name");
  }
});

// START SERVER
app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
