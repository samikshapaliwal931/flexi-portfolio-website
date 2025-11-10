import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();
const PORT = process.env.PORT || 5000;
await connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/contact", contactRoutes);

app.use((req,res)=>res.status(404).json({message:"Not Found"}));

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
