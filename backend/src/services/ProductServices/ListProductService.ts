import { Category, Product } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";

interface FilterCategory {
    name?: string;
    desc?: string;
    categoryId?: string | number;
    pageNumber?: string | number;
}

interface Response {
    products: Product[];
    count: number;
    hasMore: boolean;
}

const ListProductService = async (filter: FilterCategory): Promise<Response> => {
    let whereCondition: any = {};

    if (filter.name) {
        whereCondition.name = {
            contains: filter.name
        };
    }

    if (filter.desc) {
        whereCondition.desc = {
            contains: filter.desc
        };
    }

    if (filter.categoryId) {
        whereCondition.categoryId = +filter.categoryId;
    }

    const take = 20;
    const skip = take * (+(filter.pageNumber ?? "1") - 1);

    const products = await prisma.product.findMany({
        where: whereCondition,
        include: {
            category: true,
            exteriorImages: true,
            interiorImages: true
        }
    }).catch((e) => {
        throw new AppError("ERR_LIST_PRODUCT");
    });

    const count = await prisma.product.count({
        where: whereCondition
    });

    const hasMore = count > skip + products.length;

    return {
        products,
        count,
        hasMore
    };
}

export default ListProductService;