import express from "express";
import path from "node:path";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.resolve("public")));

app.get("/api/health", (_req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        instanceId: process.pid,
    });
});

app.listen(PORT, () => {
    console.log(`System Design Lab running on port ${PORT}`);
});