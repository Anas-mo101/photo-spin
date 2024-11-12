import { id } from "date-fns/locale";
import prisma from "../../database";

const LogProductViewService = async (id: number, cookieKey?: string, fingerPrintKey?: string) => {
    const viewThreshold = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago

    const existingLog = await prisma.productView.findFirst({
        where: {
            productId: +id,
            OR: [
                { cookieKey, viewedAt: { gte: viewThreshold } },
                { fingerPrintKey, viewedAt: { gte: viewThreshold } }
            ]
        }
    });

    if (!existingLog) {
        // If no recent view log, insert a new view log
        await prisma.productView.create({
            data: {
                productId: +id,
                cookieKey,
                fingerPrintKey
            }
        });
    }
}


export default LogProductViewService;