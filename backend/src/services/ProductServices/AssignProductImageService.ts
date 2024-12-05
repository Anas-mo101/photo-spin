import { Image, Prisma } from "@prisma/client";
import prisma from "../../database";
import sizeOf from "image-size";
import path from "path";
import AppError from "../../errors/AppError";
import { unlink, stat } from "fs";
import { logger } from "../../utils/logger";

interface ProductImageAssignaion {
    id: number;
    order: number;
    type: string;
    image: Express.Multer.File
}

const isPortEmpty = (): boolean => {
    return process.env.BACKEND_PORT !== "" &&
        process.env.BACKEND_PORT !== null &&
        process.env.BACKEND_PORT !== undefined;
}

const AssignProductImageService = async (data: ProductImageAssignaion): Promise<Image> => {
    const { id, type, image, order } = data;

    const serverPORT = isPortEmpty() ? `:${process.env.BACKEND_PORT}` : ``;

    const serverURL = process.env.BACKEND_URL + serverPORT;
    const publicURL = serverURL + `/public/${id}/${type}/` + image.filename;

    const size = sizeOf( image.path );

    const newImageData: Prisma.ImageCreateInput = {
        name: image.filename,
        publicUrl: publicURL,
        extention: path.extname(image.filename),
        width: size.width ?? 0,
        height: size.height ?? 0,
        order: order
    };

    if (type === "exterior") {
        newImageData.productExterior = {
            connect: { id: id }
        }
    } else if (type === "closeup") {
        newImageData.productCloseup = {
            connect: { id: id }
        }
    }else {
        newImageData.productInterior = {
            connect: { id: id }
        }
    }

    const newImage = await prisma.image.create({
        data: newImageData
    }).catch((e) => {
        stat(image.path, function (err, stats) {
            if (err) {
                logger.error("ERR_FS_STAT", err);
                return;
            }

            unlink(image.path, function (err) {
                if (err) {
                    logger.error("ERR_FS_UNLINK", err);
                    return err;
                }
            });
        });

        throw new AppError("ERR_IMAGE_ASSIGNING");
    });

    return newImage;
}

export default AssignProductImageService;