import express from "express";

export const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

const api = express();
app.use("/api", api);

import { authRoutes } from "./src/routes/";
api.use("/auth", authRoutes);