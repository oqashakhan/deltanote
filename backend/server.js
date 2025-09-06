import cors from 'cors'
import express from "express";
import notesRoutes from "./routes/nodesRoutes.js";  
import { connectDB } from "./config/db.js";

const app = express();
const PORT = 3003;

// Middleware
app.use(express.json());
app.use(cors(
  {
    origin:"http://localhost:5173"
  }
))

// Connect to MongoDB first
connectDB();

// Routes
app.use("/api/notes", notesRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
