import express from "express";
import helloRouter from "./routes/hello.js";
import { auth } from "./middleware/auth.js";
import { listItems } from "./services/items.js";

const app = express();
app.use(express.json());

app.get("/private", auth, (req, res) => res.json({ ok: true }));
app.use("/hello", helloRouter);

app.get("/items", async (req, res, next) => {
  try {
    const data = await listItems();
    res.json(data);
  } catch (e) {
    next(e);
  }
});

app.get("/boom", async (req, res, next) => {
  try {
    throw new Error("fail");
  } catch (e) {
    next(e);
  }
});

app.get("/status", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// central error handler
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

import { getItemCount } from "./services/db.js";
app.get("/item-count", async (req, res, next) => {
  try {
    res.json({ count: await getItemCount() });
  } catch (e) {
    next(e);
  }
});

export default app;
