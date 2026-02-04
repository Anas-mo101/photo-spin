import { useEffect, useState } from "react";
import { IProduct, IViews } from "../interface";
import { LineChart } from "./BaseLineChart"
import { listProductViews } from "../services/productServices";

interface ChartProps {
    product: IProduct | null;
}

interface ChartParams {
    from?: string;
    to?: string;
}

export const Chart: React.FC<ChartProps> = ({ product }) => {
    const [ views, setViews ] = useState<IViews[]>([]);
    const [ params, setParams ] = useState<ChartParams>({});

    useEffect(() => {
        const fetch = async () => {
            if (!product) {
                return;
            }

            const response = await listProductViews(product.id, params.from, params.to);

            if(!response){
                return;
            }

            setViews(response);
        }

        fetch();
    }, [product, params])

    if (!product) {
        return (<></>)
    }

    const setOneMonth = () => {
        const now = new Date().toISOString();

        const from = new Date();
        from.setMonth( from.getMonth() - 1 );

        setParams({
            from: from.toISOString(),
            to: now
        })
    }

    const setSixMonth = () => {
        const now = new Date().toISOString();

        const from = new Date();
        from.setMonth( from.getMonth() - 6 );

        setParams({
            from: from.toISOString(),
            to: now
        })
    }

    const setYear = () => {
        const now = new Date().toISOString();

        const from = new Date();
        from.setMonth( from.getMonth() - 12 );

        setParams({
            from: from.toISOString(),
            to: now
        })
    }

    const setAll = () => {
        setParams({
            from: undefined,
            to: undefined
        })
    }

    return (
        <div className="sm:mx-auto mb-4 w-11/12">
            <div className="mt-6">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="mt-6 mb-2 text-tremor-default font-medium text-tremor-content-strong  -strong">
                        Analytics
                    </h4>

                    <div className="flex w-1/2 justify-between items-center">
                        <button onClick={() => setOneMonth()} className="px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 outline outline-offset-2 outline-gray-700">
                            1 Month
                        </button>
                        <button onClick={() => setSixMonth()} className="px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 outline outline-offset-2 outline-gray-700">
                            6 Months
                        </button>
                        <button onClick={() => setYear()} className="px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 outline outline-offset-2 outline-gray-700">
                            1 Year
                        </button>
                        <button onClick={() => setAll()} className="px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 outline outline-offset-2 outline-gray-700">
                            All
                        </button>
                    </div>
                </div>

                <LineChart
                    className="h-80"
                    data={views}
                    index="date"
                    categories={["viewers"]}
                    xValueFormatter={(date) => {
                        const utc = new Date(date).toUTCString().split(" ");
                        return utc[1] + " " + utc[2] + " " + utc[3];
                    }}
                    onValueChange={(v) => console.log(v)}
                    xAxisLabel="Time"
                    yAxisLabel="Views"
                />
            </div>
        </div>
    )
}