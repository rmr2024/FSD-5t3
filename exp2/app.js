const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.get('/login', (req, res) => {
    res.send('<h1>Login Page</h1><form method="POST" action="/login"><input type="text" name="username" placeholder="Username"/><input type="password" name="password" placeholder="Password"/><button type="submit">Login</button></form>');
});


app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'password') {
        res.send('<h1>Login Successful</h1>');
    } else {
        res.send('<h1>Login Failed</h1>');
    }
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
