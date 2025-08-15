import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const ___dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(___dirname, "../.env") });

import { connectDB } from "./config/db.js";
import router from "./routes/product.route.js";





const app = express();
const __dirname = path.resolve();
const port = process.env.PORT || 5001;

app.use(express.json());
app.use("/api/products", router);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "frontend/dist")));

    app.get("/*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
    });

}

app.listen(port, async() => {
     await connectDB();
    console.log(`Server running on http://localhost:${port}`);
});
