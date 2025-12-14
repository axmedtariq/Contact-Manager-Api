const express = require("express");
const dotenv = require("dotenv").config();
const mongoose = require("mongoose");
const errorHandler = require("./Middleware/ErroHandler"); // fixed name
<<<<<<< HEAD
const connectDB = require("./config/dbconnections");
const app = express();


connectDB();
=======
const app = express();

>>>>>>> 849a28a (first commit)
// Environment variables
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB (v7+ style)
mongoose.connect(MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((err) => console.log("MongoDB Connection Error:", err));

// Routes
app.use("/api/contacts", require("./Routes/contactRoute"));
<<<<<<< HEAD
app.use("/api/users", require("./Routes/userRoute"))
=======
>>>>>>> 849a28a (first commit)

// Error handling middleware (after routes)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
