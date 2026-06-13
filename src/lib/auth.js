import { MongoClient } from "mongodb";
import { betterAuth, roblox } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { role } from "better-auth/client";

const client = new MongoClient(process.env.MONGODB_URI);

try {
  await client.connect();
  console.log("✅ MongoDB Connected Successfully");
} catch (err) {
  console.error("❌ MongoDB Connection Error:", err);
}

const db = client.db("hireLoop");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },
  database: mongodbAdapter(db,{
    client
  }),user:{
    additionalFields:{
      role:{
        default:'seeker'
      }
    }
  }
});