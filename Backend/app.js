const express = require("express");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: ['http://localhost:5173'], 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true // Optional: allow cookies/auth headers
};

app.use(cors(corsOptions));
app.use(express.json());

app.get("/test", (req, res) => {
    res.json({ message: "Hello from the backend!" });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});