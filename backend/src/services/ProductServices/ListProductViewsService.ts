import prisma from "../../database";
import AppError from "../../errors/AppError";


const ListProductViewsService = async (id: number, from?: string, to?: string) => {

    if (from && Number.isNaN(Date.parse(from))) {
        throw new AppError("ERR_INVAILD_DATE");
    }

    if (to && Number.isNaN(Date.parse(to))) {
        throw new AppError("ERR_INVAILD_DATE_2");
    }

    if (from && to) {
        const toDate = Date.parse(to);
        const fromDate = Date.parse(from);

        if (fromDate >= toDate) {
            throw new AppError("ERR_INVALID_DATES");
        }
    }

    const views = await prisma.productView.findMany({
        select: {
            viewedAt: true,
        },
        where: {
            productId: +id,
            viewedAt: {
                gte: from,
                lt: to
            }
        },
        orderBy: {
            viewedAt: "asc"
        }
    });

    const map = new Map();
    views.forEach((view) => {
        const createDate = new Date(view.viewedAt);

        const yyyy = createDate.getFullYear();
        let mm: string | number = createDate.getMonth() + 1;
        let dd: string | number = createDate.getDate();

        if (dd < 10) dd = '0' + dd;
        if (mm < 10) mm = '0' + mm;

        const formattedToday = yyyy + '/' + mm + '/' + dd;
        const unixFormatedToday = new Date(formattedToday).toUTCString();

        const withSameCreateDate = map.get(unixFormatedToday) || [];
        withSameCreateDate.push(view);
        map.set(unixFormatedToday, withSameCreateDate);
    });

    const groupedByDate: { date: string, viewers: number }[] = [];
    map.forEach((views, viewedAt) => {
        groupedByDate.push({
            date: viewedAt,
            viewers: views.length
        });
    });


    return groupedByDate;
}


export default ListProductViewsService; 