import { Category } from "@prisma/client";
import prisma from "../../database"
import AppError from "../../errors/AppError";

const ShowCategoryService = async (id: number): Promise<Category> => {
    const category = await prisma.category.findUnique({
        where: { id }
    });

    if (!category) {
        throw new AppError("ERR_NO_CATEGORY_FOUND");
    }

    return category;
}

export default ShowCategoryService;