const express = require("express");
const Log = require("./logger");

const app = express();

app.get("/", async (req, res) => {

    await Log(
        "backend",
        "info",
        "route",
        "Root API called successfully"
    );

    res.send("Logging Middleware Working");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});