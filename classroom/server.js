const express = require("express");
const app = express();
const users = require("./routes/user.js")
const posts = require("./routes/post.js")
const cookieParser = require("cookie-parser");

app.use(cookieParser("secretcode"));

app.get("/getsignedcookie", (req, res) => {
    res.cookie("made-in", "India", { signed: true })
    res.send("You got signed cookie")
})

app.get("/getcookies", (req, res) => {
    res.cookie("greet", "hello");
    res.send("You got cookies");
});

app.get("/verify", (req, res) => {
    console.log(req.signedCookie);
    res.send("verified")
})

app.get("/greet", (req, res) => {
    let { name = "anonymous" } = req.cookies;
    res.send(`Hello ${name}`);
})
app.get("/", (req, res) => {
    console.dir(req.cookies);
    res.send("I am root")
})


app.use("/users", users);
app.use("/posts", posts);



app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
