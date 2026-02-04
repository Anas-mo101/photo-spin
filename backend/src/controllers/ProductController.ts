import { Request, Response } from "express";
import AppError from "../errors/AppError";
import ListProductService from "../services/ProductServices/ListProductService";
import ShowProductService from "../services/ProductServices/ShowProductService";
import DeleteProductService from "../services/ProductServices/DeleteProductService";

import CreateProductService from "../services/ProductServices/CreateProductService";
import AssignProductImageService from "../services/ProductServices/AssignProductImageService";
import UpdateProductService from "../services/ProductServices/UpdateProductService";
import RemoveProductImageService from "../services/ProductServices/RemoveProductImageService";
import UpdateProductImageService from "../services/ProductServices/UpdateProductImageService";
import LogProductViewService from "../services/ProductServices/LogProductViewService";
import SwapProductImageService from "../services/ProductServices/SwapProductImageService";
import AssignProductVideoService from "../services/ProductServices/AssignProductVideoService";
import prisma from "../database";
import ListProductViewsService from "../services/ProductServices/ListProductViewsService";
import path from "path";

type IndexQuery = {
    name: string;
    desc: string;
    categoryId: string;
    pageNumber: string;
};

export const index = async (req: Request, res: Response): Promise<Response> => {
    const { name, desc, categoryId, pageNumber } = req.query as IndexQuery;

    const { products, count, hasMore } = await ListProductService({
        name,
        desc,
        categoryId,
        pageNumber
    });

    return res.json({ products, count, hasMore });
};

export const store = async (req: Request, res: Response): Promise<Response> => {
    const { name, desc, categoryId } = req.body;

    const product = await CreateProductService({ name, desc, categoryId });

    return res.status(200).json(product);
};

export const storeView = async (req: Request, res: Response): Promise<Response> => {
    const { id } = req.params;
    const { userIdentifier, deviceFingerprint } = req.body;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    await LogProductViewService(+id, userIdentifier, deviceFingerprint);

    return res.status(200).json({});
};

export const listViews = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id } = req.params;
    const { from, to } = req.query;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const views = await ListProductViewsService(
        +id,
        typeof from === 'string' ? from : undefined,
        typeof to === 'string' ? to : undefined
    );

    return res.status(200).json(views);
};

export const upload = async (req: Request, res: Response) => {
    const media = req.file as Express.Multer.File;

    const { id } = req.params;
    const { type, order } = req.query;

    if (req.context?.isVideo) {
        const orderValue = order ?? 1
        await AssignProductVideoService(+id, media, {
            order: +orderValue
        });

        return res.status(200).json({ status: "proceessing video" });
    }

    const productImage = await AssignProductImageService({
        id: +id,
        order: +order!,
        type: `${type}`,
        image: media
    });

    return res.status(200).json(productImage);
};

export const swap = async (req: Request, res: Response) => {
    const { to } = req.body;
    const { id, imageId } = req.params;

    await SwapProductImageService(+id, +imageId, +to)

    return res.status(200).json({});
};

export const show = async (req: Request, res: Response): Promise<Response> => {
    const { id } = req.params;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const product = await ShowProductService(+id);

    return res.status(200).json(product);
};

export const embed = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const viewPath = path.join(__dirname, '..', 'public', '/view.html');

   return res.status(200).sendFile(viewPath);
};

export const update = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id } = req.params;
    const { name, desc, categoryId } = req.body;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const product = await UpdateProductService(+id, {
        name, desc, categoryId
    });

    return res.status(200).json(product);
};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id } = req.params;

    if (!id) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    await DeleteProductService(+id);

    return res.status(200).json({});
};

export const removeImage = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id, imageId } = req.params;

    if (!id || !imageId) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    await RemoveProductImageService(+imageId, +id)

    return res.status(200).json({});
};

export const updateImage = async (
    req: Request,
    res: Response
): Promise<Response> => {
    const { id, imageId } = req.params;
    const { order } = req.body;

    if (!id || !imageId) {
        throw new AppError("ERR_MISSING_PROPERTIES");
    }

    const image = await UpdateProductImageService(+imageId, { order });

    return res.status(200).json(image);
};