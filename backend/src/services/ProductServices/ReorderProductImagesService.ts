import prisma from "../../database";
import AppError from "../../errors/AppError";

const ReorderProductImages = async (pid: number) => {
    const images = await prisma.image.findMany({
        where: {
            exteriorProductId: pid
        },
        orderBy: { order: "asc" },
    });

    // Reorder the images
    const updates = images.map((image, index) => {
        const newOrder = index + 1; // New sequence starts from 1
        if (image.order !== newOrder) {
            return prisma.image.update({
                where: { id: image.id },
                data: { order: newOrder },
            });
        }
        return null;
    });

    try {
        await Promise.all(updates.filter(Boolean));
    } catch (error) {
        throw new AppError("ERR_IMAGE_REORDERING")
    }
}


export default ReorderProductImages;