const express = require("express");
const { resolve } = require("node:path");
const fs = require("fs");
const app = express();

app.use(express.json());

app.get('/user/getByName', (req, res) => {

    const name = req.query.name;

    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));

    for (const id in users) {
        if (users[id].name === name) {
            return res.json({
                id: id,
                ...users[id]
            });
        }
    }

    res.json({ message: "User name not found." });

});

app.all("/*d", (req, res) => {
    res.status(404).json({
        msg: `INVALID URL ${req.url} OR METHOD ${req.method}`
    });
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