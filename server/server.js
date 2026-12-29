import express from "express"; import mongoose from "mongoose"; import cors from "cors"; import dotenv from "dotenv";
import auth from "./routes/auth.js"; import notes from "./routes/notes.js"; import quizzes from "./routes/quizzes.js";
dotenv.config(); const app=express(); app.use(cors({origin:process.env.CLIENT_URL||"http://localhost:5173"})); app.use(express.json());
app.get("/api/health",(_,res)=>res.json({message:"StudyNest API is running"}));
app.use("/api/auth",auth); app.use("/api/notes",notes); app.use("/api/quizzes",quizzes);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:err.message||"Server error"});});
mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log("API running on port "+(process.env.PORT||5000)))).catch(e=>{console.error(e.message);process.exit(1);});