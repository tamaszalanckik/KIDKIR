import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";
import cors from "cors";

import { authRoutes, classRoutes } from "./src/routes/";

import errorMiddleware from "./src/middlewares/errorMiddleware";

export const app = express();

app.use(cors({
    origin : "http://localhost:4200",
    credentials : true,
    exposedHeaders: ['session']
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(
    session({
        secret: process.env.SESSION_SECRET!,
        cookie: {
            httpOnly: true,
            secure: false,
            maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
        },
        resave: false,
        saveUninitialized: true,
    }),
);

const api = express();
app.use("/api", api);

import { authRoutes, classRoutes, userRoutes } from "./src/routes/";
import { isActive } from "./src/middlewares/authMiddleware";

api.use("/auth", authRoutes);

api.use("/user", isActive, userRoutes);

api.use("/class", classRoutes);

app.use(...errorMiddleware);
