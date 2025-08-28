const express = require("express"); // Importing express

const app = express(); // Calling express to use in the future

const port = 3000; // Creating a port

// Our Express server is listening in port
app.listen(port, () => {
    console.log(`Server listening on port: ${port}.`)
});