const express = require('express');
const app = express();
const PORT = 3001;

// JSON middleware
app.use(express.json());

// Custom middleware (ALWAYS before routes)
app.use((req, res, next) => {
    console.log(`Request received at: ${new Date()}`);
    console.log(`${req.method} ${req.url}`);
    next();
});

// Users array
let users = [];

// Root route
app.get('/', (req, res) => {
    res.json({
        message: "Server Running",
        time: new Date()
    });
});

// GET /users
app.get('/users', (req, res) => {
    res.json({
        message: "All users fetched",
        data: users,
        time: new Date()
    });
});
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.json({
            message: "Name and Email required",
            time: new Date()
        });
    }

    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.json({
            message: "Email already exists",
            time: new Date()
        });
    }

   const newUser = {
    id: Date.now(),
    name,
    email
};

    users.push(newUser);

    res.json({
        message: "User added",
        data: newUser,
        time: new Date()
    });
});
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.json({
            message: "User not found",
            time: new Date()
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted",
        time: new Date()
    });
});
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.json({
            message: "User not found",
            time: new Date()
        });
    }

    res.json({
        message: "User found",
        data: user,
        time: new Date()
    });
});
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({
            message: "All fields required",
            time: new Date()
        });
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return res.json({
            message: "Login Success",
            time: new Date()
        });
    } else {
        return res.json({
            message: "Invalid Credentials",
            time: new Date()
        });
    }
});

// Start server (ONLY ONCE, ALWAYS LAST)
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});