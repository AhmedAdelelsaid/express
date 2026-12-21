const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

app.post('/user', (req, res) => {

    const { name, age, email } = req.body;

    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));

    if (users[email]) {
        return res.json({ message: "Email already exists." });
    }

    users[email] = { name, age, email };

    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

    res.json({ message: "User added successfully." });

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
    console.log('Server running on port 3000');
});