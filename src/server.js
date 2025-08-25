import express from "express";
import userRouter from "./routes/userRouter.js";
import cors from "cors";
import prisma from "./prisma.js";
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
// ✅ middleware to parse JSON
app.use(express.json());



// routes
app.use("/api/users", userRouter);

app.listen(PORT, async() => {
  try{
    await prisma.$connect();
    console.log(`Server running on http://localhost:${PORT}`);
    console.log("✅ Prisma connected successfully");
    
  }
  catch(error){
  console.error("❌ Failed to connect to Prisma/Database:", error.message);
  }
  
});
