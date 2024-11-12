import prisma from "../../database";
import AppError from "../../errors/AppError";


const DeleteCategoryService = async (id: number) => {
    const category = await prisma.category.delete({
        where: { id }
    });

    if (!category) {
        throw new AppError("ERR_NO_CATEGORY_DEL");
    }
}

export default DeleteCategoryService;