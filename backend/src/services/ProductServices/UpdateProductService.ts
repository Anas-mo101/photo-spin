import { Category } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";

interface UpdateProduct {
    name?: string;
    desc?: string;
    categoryId?: number;
}

const UpdateProductService = async (id: number, data: UpdateProduct): Promise<Category> => {
    let toUpdate: any = {};

    if(data.name){
        toUpdate.name = data.name;
    }

    if(data.desc){
        toUpdate.desc = data.desc;
    }

    if(data.categoryId){
        toUpdate.category = {
            connect: {
                id: +data.categoryId
            }
        }
    }

    const product = await prisma.product.update({
        where: { id },
        data: toUpdate
    }).catch((e) => {
        console.log(e);
        throw new AppError("ERR_UPDATE_PRODUCT");
    });

    return product;
}

export default UpdateProductService;