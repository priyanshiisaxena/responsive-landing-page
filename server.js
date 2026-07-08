const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary storage
let contacts = [];
let users = [];

// Home Route
app.get("/", (req, res) => {
    res.send("Server is running successfully!");
});

// Contact Form API
app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    const newContact = {
        id: contacts.length + 1,
        name,
        email,
        message
    };

    contacts.push(newContact);

    res.status(201).json({
        success: true,
        message: "Contact submitted successfully!",
        data: newContact
    });

});

// View all contacts
app.get("/contacts", (req, res) => {
    res.json(contacts);
});

// User Registration API
app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User registered successfully!",
        data: newUser
    });

});

// View all registered users
app.get("/users", (req, res) => {
    res.json(users);
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});