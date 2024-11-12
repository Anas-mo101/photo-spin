import { Router } from "express";

import isAuth from "../middleware/isAuth";
import * as CategoryController from "../controllers/CategoryController";

const categoryRoutes = Router();

categoryRoutes.get("/category", isAuth, CategoryController.index);

categoryRoutes.post("/category", isAuth, CategoryController.store);

categoryRoutes.put("/category/:id", isAuth, CategoryController.update);

categoryRoutes.get("/category/:id", isAuth, CategoryController.show);

categoryRoutes.delete("/category/:id", isAuth, CategoryController.remove);

export default categoryRoutes;
