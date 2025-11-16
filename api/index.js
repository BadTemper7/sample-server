// api/index.js
import express from "express";
import serverless from "serverless-http";
import announcementRoutes from "../routes/announcementRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/announcements", announcementRoutes);

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

export const handler = serverless(app);
export default app;