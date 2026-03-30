const express = require("express");
const cors = require("cors");
require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/students", require("./routes/studentRoutes"));
app.use("/courses", require("./routes/courseRoutes"));
app.use("/enroll", require("./routes/enrollmentRoutes"));

app.listen(5002, () => console.log("Server running on port 5002"));