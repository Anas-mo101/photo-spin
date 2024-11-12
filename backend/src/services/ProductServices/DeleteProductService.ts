import prisma from "../../database";
import AppError from "../../errors/AppError";


const DeleteProductService = async (id: number) => {
    const product = await prisma.product.delete({
        where: { id }
    });

    if (!product) {
        throw new AppError("ERR_NO_PRODUCT_DEL");
    }
}

export default DeleteProductService;