import { Category } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";

interface UpdateCategory {
    name?: string;
    desc?: string;
}

const UpdateCategoryService = async (id: number, data: UpdateCategory): Promise<Category> => {
    let toUpdate: any = {};

    if(data.name){
        toUpdate.name = data.name;
    }

    if(data.desc){
        toUpdate.desc = data.desc;
    }

    const category = await prisma.category.update({
        where: { id },
        data: toUpdate
    }).catch((e) => {
        throw new AppError("ERR_UPDATE_CATEGORY");
    });

    return category;
}

export default UpdateCategoryService;