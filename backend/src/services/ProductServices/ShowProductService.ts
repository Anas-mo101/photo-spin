import { Product } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";


const ShowProductService = async (id: number): Promise<Product> => {
    const product = await prisma.product.findUnique({
        where: { id },
        include: {
            category: true,
            exteriorImages: {
                orderBy: {
                    order: "asc"
                }
            },
            interiorImages: {
                orderBy: {
                    order: "asc"
                }
            },
        }
    });

    if (!product) {
        throw new AppError("ERR_NO_PRODUCT_FOUND");
    }

    return product;
}

export default ShowProductService;