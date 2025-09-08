const express = require("express");
const app = express();

require("./config/database");
app.use(express.json());


module.exports = app;