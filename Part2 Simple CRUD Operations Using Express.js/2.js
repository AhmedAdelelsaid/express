const express = require("express");
const { resolve } = require("node:path");
const fs = require("fs");
const app = express();

app.use(express.json());

app.patch('/user/:id', (req, res) => {

    const id = req.params.id;
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));

    if (!users[id]) {
        return res.json({ message: "User ID not found." });
    }

    if (req.body.name) {
        users[id].name = req.body.name;
    }

    if (req.body.age) {
        users[id].age = req.body.age;
    }

    if (req.body.email) {
        users[id].email = req.body.email;
    }

    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

    res.json({ message: "User updated successfully." });

});

app.all("/*d", (req, res) => {
    res
        .status(404)
        .json({ msg: `INVALID URL ${req.url} OR METHOD ${req.method}` });
});

app.use((err, req, res, next) => {
    res.status(500).json({
        errMsg: err.message,
        stack: err.stack,
        extra: err.cause,
    });
});

app.listen(3000, () => {
    console.log("server is running on port 3000");
});