import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";
import { createClient } from "@supabase/supabase-js";

dotenv.config();
const { Pool } = pkg;
const app = express();
app.use(cors());
app.use(express.json());

// Connect Postgres
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Connect Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

// Test API
app.get("/", (req, res) => {
  res.send("Backend API running ✅");
});

// Example: get all properties
app.get("/properties", async (req, res) => {
  const result = await pool.query("SELECT * FROM properties ORDER BY created_at DESC");
  res.json(result.rows);
});

// Example: image upload (get Supabase public URL)
app.post("/upload", async (req, res) => {
  const { filename } = req.body;
  const { data } = supabase.storage.from("property-images").getPublicUrl(filename);
  res.json({ publicUrl: data.publicUrl });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
