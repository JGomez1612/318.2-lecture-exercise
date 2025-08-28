const express = require("express"); // Importing express
const dotenv = require("dotenv"); // Importing dotenv
dotenv.config(); // using dotenv

const app = express(); // Calling express to use in the future

const port = process.env.PORT; // using port from our .env file

let data = ["apple", "banana", "orange"]

app.get("/", (req, res) => {
    // res.send("Hello World");
    res.json("Hello World")
})


// Our Express server is listening on port
app.listen(port, () => {
    console.log(`Server listening on port: ${port}.`)
});