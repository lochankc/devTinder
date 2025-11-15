const express = require('express');

// creating the express js application
const app = express();

// request handler
app.use("/test", (req, res) => {
    res.send("Hello world")
})

app.use("/hello", (req, res) => {
    res.send("Hello lochan kc checkoing....")
})

app.use("/", (req, res) => {
    res.send("Home page adjaskdjadjksda")
})

// server is listenig
app.listen(3000, () => {
    console.log("server is running....")
})