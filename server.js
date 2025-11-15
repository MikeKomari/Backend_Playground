import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
// const cors = require("cors");
const app = express();
const port = process.env.PORT || "8000";
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
	res.send("Hello from localhost" + port);
});

app.use("/user", userRoutes);

app.listen(port, () => {
	console.log("hii");
});
