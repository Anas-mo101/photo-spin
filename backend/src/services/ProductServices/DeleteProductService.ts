import { rmSync, statSync } from "node:fs";
import prisma from "../../database";
import AppError from "../../errors/AppError";

const DeleteProductService = async (id: number) => {
    const product = await prisma.product.delete({
        where: { id }
    });

    if (!product) {
        throw new AppError("ERR_NO_PRODUCT_DEL");
    }

    try {
        const productDirPath = `./public/${id}`;

        if(statSync(productDirPath)){
            rmSync(productDirPath, {recursive: true, force: true});
        }
    } catch (e) {
        throw new AppError("ERR_FS_UNLINK");
    }
}

export default DeleteProductService;