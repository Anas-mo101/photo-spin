import express, { Router } from "express";

import userRoutes from "./userRoutes";
import authRoutes from "./authRoutes";
import categoryRoutes from "./categoryRoutes";
import productRoutes from "./productRoutes";

const routes = Router();

routes.use("/api", userRoutes);
routes.use("/api/auth", authRoutes);
routes.use("/api", categoryRoutes);
routes.use("/api", productRoutes);


export default routes;
