import mongoose from "mongoose";

export const  connectDB = async () => {

  try {
    console.log("connectin in progress")
    await mongoose.connect(
      "mongodb://oqasha_notes:mrrobot@ac-l5yfa3j-shard-00-00.bo6tdui.mongodb.net:27017,ac-l5yfa3j-shard-00-01.bo6tdui.mongodb.net:27017,ac-l5yfa3j-shard-00-02.bo6tdui.mongodb.net:27017/notes_db?ssl=true&replicaSet=atlas-82humh-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ Connection failed: " + error);
    process.exit(1);
  }
};

