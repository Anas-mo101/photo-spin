import { Request, Response, NextFunction } from "express";

import AppError from "../errors/AppError";

const uploadValidation = (req: Request, res: Response, next: NextFunction): void => {
    const { id } = req.params;
    const { type, order } = req.query;

    if (!id || !type || !order) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    if (typeof type !== "string") {
        throw new AppError("ERR_MISSING_PROPERTIES_1");
    }

    if (["exterior", "interior", "closeup"].includes(type) == false) {
        throw new AppError("ERR_INVALID_UPLOAD_TYPE");
    }

    return next();
};

export default uploadValidation;
