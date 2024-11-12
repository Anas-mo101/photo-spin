import { verify } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

import AppError from "../errors/AppError";
import authConfig from "../config/auth";

const uploadValidation = (req: Request, res: Response, next: NextFunction): void => {
    const { id } = req.params;
    const { type, order } = req.query;

    if (!id || !type || !order) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    if (!(type instanceof String) || typeof type !== "string") {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    if (["exterior", "interior"].includes(type) == false) {
        throw new AppError("ERR_INVALID_UPLOAD_TYPE");
    }

    return next();
};

export default uploadValidation;
