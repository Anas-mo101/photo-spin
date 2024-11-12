import { Category } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";


const CreateCategoryService = async (name: string, desc: string): Promise<Category> => {
    const category = await prisma.category.create({
        data: {
            name,
            desc
        }
    });

    if (!category) {
        throw new AppError("ERR_CREATE_CATEGORY");
    }

    return category;
}

export default CreateCategoryService;