import prisma from "../../database";



const SwapProductImageService = async (id: number, imageId: number, to: number) => {

    const swapImageCondiditon = {
        id: +imageId,
        exteriorProductId: +id
    }
    const swapImage = await prisma.image.findUnique({
        where: swapImageCondiditon
    });


    const imageToSwapWithCondition = {
        id: +to,
        exteriorProductId: +id
    }
    const imageToSwapWith = await prisma.image.findUnique({
        where: imageToSwapWithCondition
    });

    await Promise.all([
        prisma.image.update({
            where: swapImageCondiditon,
            data: {
                order: imageToSwapWith?.order
            }
        }),
        prisma.image.update({
            where: imageToSwapWithCondition,
            data: {
                order: swapImage?.order
            }
        })
    ]);
}


export default SwapProductImageService;