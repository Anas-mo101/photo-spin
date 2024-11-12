import { Request, Response } from "express";
import AppError from "../errors/AppError";
import ListCategoryService from "../services/CategoryServices/ListCategoryService";
import CreateCategoryService from "../services/CategoryServices/CreateCategoryService";
import ShowCategoryService from "../services/CategoryServices/ShowCategoryService";
import UpdateCategoryService from "../services/CategoryServices/UpdateCategoryService";
import DeleteCategoryService from "../services/CategoryServices/DeleteCategoryService";


type IndexQuery = {
    name: string;
    pageNumber: string;
};

export const index = async (req: Request, res: Response): Promise<Response> => {
    const { name, pageNumber } = req.query as IndexQuery;

    const { categories, count, hasMore } = await ListCategoryService({ name, pageNumber });

    return res.json({ categories, count, hasMore });
};

export const store = async (req: Request, res: Response): Promise<Response> => {
    const { name, desc } = req.body;

    if (!name || !desc) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const category = await CreateCategoryService(name, desc);

    return res.status(200).json(category);
};

export const show = async (req: Request, res: Response): Promise<Response> => {
    const { id } = req.params;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const category = await ShowCategoryService(parseInt(id));

    return res.status(200).json(category);
};

export const update = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id } = req.params;
    const { name, desc } = req.body;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const category = await UpdateCategoryService(parseInt(id), { name, desc });

    return res.status(200).json(category);
};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id } = req.params;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    await DeleteCategoryService( parseInt(id) );

    return res.status(200);
};
