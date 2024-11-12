import { Image } from "@prisma/client";
import { da } from "date-fns/locale";
import prisma from "../../database";
import AppError from "../../errors/AppError";


interface ProductImageUpdate {
    order?: number;
}

const UpdateProductImageService = async (imageId: number, data?: ProductImageUpdate): Promise<Image> => {
    let toUpdate: any = {};

    if (data?.order) {
        toUpdate.order = data.order;
    }

    const image = await prisma.image.update({
        where: {
            id: imageId
        },
        data: toUpdate
    }).catch((e) => {
        throw new AppError("ERR_IMAGE_UPDATE");
    });

    return image;
}

export default UpdateProductImageService;