const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Contact = require("./models/Contact");
const User = require("./models/User");
const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/responsiveLandingDB")
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((error) => {
    console.log("MongoDB connection error:", error);
});

// Home Route
app.get("/contacts", async (req, res) => {

    const contacts = await Contact.find();

    res.json(contacts);

});

// Contact Form API
app.post("/contact", async (req, res) => {

    try {

        const { name, email, message } = req.body;

        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();

        res.status(201).json({
            success: true,
            message: "Contact submitted successfully!",
            data: newContact
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

// View all contacts
app.get("/contacts", async (req, res) => {
    try {
        const contacts = await Contact.find();

        res.json(contacts);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
// User Registration API
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "User registered successfully!",
            data: newUser
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// View all registered users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();

        res.json(users);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});