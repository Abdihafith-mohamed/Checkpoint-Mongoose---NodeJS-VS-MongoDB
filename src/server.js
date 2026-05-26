import express from "express";
import personsRoutes from "./routes/v1/personsRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

//this is middleware that will parse the JSON bodies 
app.use(express.json());

app.use("/api/v1/persons", personsRoutes);

app.listen(PORT, () => {
  console.log("server started on PORT:", PORT);
});

//mongodb+srv://odhiamboian096_db_user:HH8aFmRkF6Qchs96@cluster0.pkbfkb7.mongodb.net/?appName=Cluster0