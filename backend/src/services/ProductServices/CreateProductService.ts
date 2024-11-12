import { Category, Product } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";

interface ProductData {
    name: string;
    desc: string;
    categoryId: number;
}

const CreateProductService = async (data: ProductData): Promise<Product> => {
    const product = await prisma.product.create({
        data: data
    });

    if (!product) {
        throw new AppError("ERR_CREATE_PRODUCT");
    }

    return product;
}

export default CreateProductService;