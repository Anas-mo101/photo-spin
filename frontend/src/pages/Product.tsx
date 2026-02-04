import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { useQuery } from "../hooks/useQuery";
import toastError from "../errors/toastError";
import { Card, Divider, Icon, Title } from "@tremor/react";
import { ICategory, IProduct } from "../interface";
import { InformationCircleIcon } from "@heroicons/react/20/solid";
import { SelectTrigger, SelectValue, SelectContent, Select, SelectItem } from "../components/BaseSelect";
import { getCategories } from "../services/categoryServices";
import { addProduct, getProduct, updateProduct } from "../services/productServices";
import { toast } from "react-toastify";
import MediaManager from "../components/MediaManager";
import IntegrationGuide from "../components/IntegrationGuide";
import { Chart } from "../components/Chart";

const Product: React.FC = () => {
    const query = useQuery();
    const [isAdd, setIsAdd] = useState<boolean>(false);
    const history = useHistory();

    const [productToEdit, setProductToEdit] = useState<IProduct | null>(null);

    const [name, setName] = useState<string>("");
    const [desc, setDesc] = useState<string>("");
    const [categoryId, setCategoryId] = useState<number | null>(null);


    const [categories, setCategories] = useState<ICategory[]>([]);
    const [categoryPage, setCategoryPage] = useState(1);
    const [hasCategoriesMore, setHasCategoriesMore] = useState(false);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        const add = query.get("add");
        const id = query.get("id");

        const init = async () => {
            if (id) {
                const product = await getProduct(+id);
                setProductToEdit(product);

                if (product) {
                    setName(product.name);
                    setDesc(product.desc);
                    setCategoryId(product.categoryId)
                }
            } else if (add) {
                setIsAdd(true);
            }
        }

        init();
    }, [query]);


    useEffect(() => {
        const fetchData = async () => {
            const response = await getCategories("", categoryPage);
            setCategories(prevState => ([...prevState, ...response.items]));
            setHasCategoriesMore(response.hasMore);
        }

        fetchData();
    }, [categoryPage])

    const reload = async () => {
        if (productToEdit?.id) {
            const product = await getProduct(+productToEdit?.id);
            setProductToEdit(product);

            if (product) {
                setName(product.name);
                setDesc(product.desc);
                setCategoryId(product.categoryId)
            }
        }
    }

    const add = async () => {
        setIsLoading(true);

        if (!categoryId) {
            toastError("Missing Category Id")
            return;
        }

        const product = await addProduct(name, desc, categoryId);

        setIsLoading(false);

        toast.success("Product Created Succcesfully")

        if (product) {
            history.push(`/product?id=${product.id}`)
        } else {
            history.push("/")
        }
    }

    const edit = async () => {
        if (!productToEdit) {
            toastError("Id not defined");
            return;
        }

        let toUpdate: any = { desc, name, categoryId }

        setIsLoading(true);

        await updateProduct(productToEdit.id, {
            ...toUpdate
        });

        setIsLoading(false);

        toast.success("Product Updated Succcesfully")
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            if (isAdd) {
                await add();
            } else {
                await edit();
                history.push('/');
            }
        } catch (error) {
            toastError(error)
        }
    }


    return (
        <Card className="mt-6">
            <div className="flex flex-col justify-center items-center">
                <div>
                    <div className="flex">
                        <Title> {isAdd ? "New Product" : "Edit Product"} </Title>
                        <Icon icon={InformationCircleIcon} variant="simple" tooltip={isAdd ? "Add New Product" : "Change Existing Product Details"} />
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="mt-6 w-1/3">
                    <div className="mb-2">
                        <label className="block text-sm font-semibold text-gray-800" >
                            Name
                        </label>
                        <input
                            onChange={({ target }) => {
                                if (!isAdd) {
                                    setProductToEdit({
                                        ...productToEdit!,
                                        name: target.value,
                                    });
                                }

                                setName(target.value)
                            }}
                            type="name"
                            value={isAdd ? name : productToEdit?.name}
                            className="block w-full px-4 py-2 mt-2 text-blue-700 bg-white border border-slate-800 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
                        />
                    </div>
                    <div className="mb-2">
                        <label className="block text-sm font-semibold text-gray-800 mb-2" >
                            Category
                        </label>
                        <Select
                            value={isAdd ? categoryId?.toString() : productToEdit?.categoryId.toString()}
                            onValueChange={(value) => {
                                if (!value) {
                                    return;
                                }

                                if (!isAdd) {
                                    setProductToEdit({
                                        ...productToEdit!,
                                        categoryId: +value,
                                    });
                                }

                                setCategoryId(+value);
                            }}
                        >
                            <SelectTrigger className="border-black">
                                <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((item) => (
                                    <SelectItem key={item.id} value={item.id.toString()}>
                                        {item.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="mb-2">
                        <label className="block text-sm font-semibold text-gray-800" >
                            Description
                        </label>
                        <textarea
                            onChange={({ target }) => {
                                if (!isAdd) {
                                    setProductToEdit({
                                        ...productToEdit!,
                                        desc: target.value,
                                    });
                                }

                                setDesc(target.value)
                            }}
                            value={isAdd ? desc : productToEdit?.desc}
                            className="block w-full px-4 py-2 mt-2 text-blue-700 bg-white border border-slate-800 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
                        />
                    </div>
                    <div className="mt-6 w-1/2">
                        <button disabled={isLoading} className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 outline outline-offset-2 outline-gray-700">
                            {isLoading ? "Hold on..." : (productToEdit == null ? "Add New Product" : "Edit Product")}
                        </button>
                    </div>
                </form>
                <Divider />
                <MediaManager product={productToEdit} reload={reload} />
                <Divider />
                <IntegrationGuide product={productToEdit} />
                <Divider />
                <Chart product={productToEdit} />
            </div>
        </Card>
    )
}

export default Product;