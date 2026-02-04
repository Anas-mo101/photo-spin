import { Router } from "express";

import isAuth from "../middleware/isAuth";
import * as ProductController from "../controllers/ProductController";

import uploadConfig from "../config/upload";
import multer from "multer";
import uploadValidation from "../middleware/uploadValidation";

const productRoutes = Router();

const upload = multer(uploadConfig);

productRoutes.get("/product", isAuth, ProductController.index);
productRoutes.post("/product", isAuth, ProductController.store);
productRoutes.put("/product/:id", isAuth, ProductController.update);
productRoutes.get("/product/:id", ProductController.show);
productRoutes.delete("/product/:id", isAuth, ProductController.remove);

productRoutes.get(
    "/product/:id/embed",
    ProductController.embed
);

productRoutes.post(
    "/product/:id/view",
    ProductController.storeView
);

productRoutes.get(
    "/product/:id/view",
    isAuth,
    ProductController.listViews
);

productRoutes.post(
    "/product/:id/image",
    isAuth,
    uploadValidation,
    upload.single('image'),
    ProductController.upload
);


productRoutes.delete(
    "/product/:id/image/:imageId",
    isAuth,
    ProductController.removeImage
);

productRoutes.post(
    "/product/:id/image/:imageId/swap",
    isAuth,
    ProductController.swap
);

productRoutes.put(
    "/product/:id/image/:imageId",
    isAuth,
    ProductController.updateImage
);


export default productRoutes;
