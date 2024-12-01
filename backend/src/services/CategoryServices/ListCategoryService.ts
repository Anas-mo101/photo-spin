import { Category } from "@prisma/client";
import prisma from "../../database";
import AppError from "../../errors/AppError";

interface FilterCategory {
    name?: string;
    desc?: string;
    pageNumber?: string | number
}

interface Response {
    categories: Category[];
    count: number;
    hasMore: boolean;
}

const ListCategoryService = async (filter: FilterCategory): Promise<Response> => {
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

    const take = 20;
    const skip = take * (+(filter.pageNumber ?? "1") - 1);

    const categories = await prisma.category.findMany({
        where: whereCondition,
    }).catch((e) => {
        throw new AppError("ERR_LIST_CATEGORY");
    });

    const count = await prisma.category.count({
        where: whereCondition
    });

    const hasMore = count > skip + categories.length;

    return {
        categories,
        count,
        hasMore
    };

}

export default ListCategoryService;