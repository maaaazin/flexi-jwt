const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Database Connected"))
    .catch((err) => {
        console.log("Could not connect to database: ", err);
        process.exit();
    });

app.get("/hello", (req, res) => {
    res.json("Hello Crud Project from SIT");
});

const UserRoute = require("./routes/routes");
app.use("/", UserRoute);
