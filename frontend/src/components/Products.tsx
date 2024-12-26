import { InformationCircleIcon, PlusIcon, TrashIcon, EyeIcon } from "@heroicons/react/24/solid";

import {
    Card,
    Title,
    TabPanel,
    Icon,
    Table,
    Flex,
    TableBody,
    TableCell,
    TableHead,
    TableHeaderCell,
    TableRow,
    Button,
} from "@tremor/react";
import Spinner from "./Spinner";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../services/productServices";
import { getCategories } from "../services/categoryServices";
import { useHistory } from "react-router-dom";
import { IProduct, ICategory } from "../interface";
import ConfirmationDialog from "./ConfirmationDialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./BaseSelect";
import { usePrevious } from "../hooks/usePrevious";

interface ISearchQuery {
    page: number
    search: string
    searchCategory: string
}

const Products: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const history = useHistory();
    const [products, setProducts] = useState<IProduct[]>([]);

    const [hasMore, setHasMore] = useState(false);
    const [search, setSearch] = useState<string>("");
    const [searchCategory, setSearchCategory] = useState<string>("");
    const [page, setPage] = useState(1);

    const [categories, setCategories] = useState<ICategory[]>([]);
    const [categoryPage, setCategoryPage] = useState(1);
    const [hasCategoriesMore, setHasCategoriesMore] = useState(false);

    const prev = usePrevious<ISearchQuery>({page, search, searchCategory});

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const response = await getProducts(search, page, searchCategory);
            
            if (prev?.page !== page) {
                setProducts(prevState => ([...prevState, ...response.items]));
            } else {
                setProducts( response.items );
            }

            setHasMore(response.hasMore);
            setIsLoading(false);
        }

        fetchData();
    }, [page, search, searchCategory])

    useEffect(() => {
        const fetchData = async () => {
            const response = await getCategories("", categoryPage);
            setCategories(prevState => ([...prevState, ...response.items]));
            setHasCategoriesMore(response.hasMore);
        }

        fetchData();
    }, [categoryPage])

    const nextPage = () => {
        if (hasMore) {
            setPage(page + 1);
        }
    }

    const nextCategoryPage = () => {
        if (hasCategoriesMore) {
            setCategoryPage(page + 1);
        }
    }

    const deleteProductAction = async (id: number) => {
        setIsLoading(true);
        await deleteProduct(id);
        const filtered = products.filter((product) => product.id !== id);
        setProducts(filtered);
        setIsLoading(false);
    }

    const setProductList = (products: Array<IProduct>) => {
        if (!products || products.length <= 0) {
            return <></>
        }

        return products.map((item) => (
            <TableRow key={item.name}>
                <TableCell>{item.name}</TableCell>
                <TableCell className="text-right">{item.category.name}</TableCell>
                <TableCell className="text-right">{item.exteriorImages && item.exteriorImages?.length >= 1 ? item.exteriorImages?.length : "None"}</TableCell>
                <TableCell className="text-right">{item.interiorImages && item.interiorImages?.length >= 1 ? item.interiorImages?.length : "None"}</TableCell>
                <TableCell className="text-right">{item.desc.length > 20 ? item.desc.substring(0, 20) + " ..." : item.desc}</TableCell>
                <TableCell className="text-center">
                    <ConfirmationDialog
                        title={"Confrim Product Deletion ?"}
                        desc={"Are you sure you want to delete Product id " + item.id}
                        cancelText={"Cancel Deletion"}
                        confrimText={"Delete Product"}
                        onConfrim={() => deleteProductAction(item.id)}
                        trigger={
                            <Button className="bg-white mx-2 w-8 h-8">
                                <Icon icon={TrashIcon} variant="simple" tooltip="Delete Product" />
                            </Button>
                        }
                    />
                    <Button onClick={() => history.push('product?id=' + item.id)} className="bg-white mx-2 w-8 h-8">
                        <Icon icon={EyeIcon} variant="simple" tooltip="View Product Details" />
                    </Button>
                </TableCell>
            </TableRow>
        ))
    }

    return (
        <>
            <TabPanel>
                <Card className="mt-6">
                    <div>
                        <Flex className="space-x-0.5 justify-between" justifyContent="start" alignItems="center">
                            <div className="flex">
                                <Title> Products </Title>
                                <Icon icon={InformationCircleIcon} variant="simple" tooltip="List of products" />
                            </div>
                            <div className="flex items-center gap-2 w-1/2">
                                <Select
                                    onValueChange={(value) => {
                                        setSearchCategory(value === "0" ? "" : value);
                                    }}
                                >
                                    <SelectTrigger className="rounded-lg h-8 border-blue-500">
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem key={0} value={"0"}>
                                            -
                                        </SelectItem>
                                        {categories.map((item) => (
                                            <SelectItem key={item.id} value={item.id.toString()}>
                                                {item.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <input
                                    placeholder="Search Products ..."
                                    id="search"
                                    name="search"
                                    type="search"
                                    className="rounded-lg h-8 border-blue-500"
                                    onChange={({ target }) => {
                                        setProducts([]);
                                        setPage(1);
                                        setSearch(target.value)
                                    }}
                                />
                                <Button onClick={() => history.push("/product?add=true")} className="bg-white w-8 h-8 flex-none">
                                    <Icon icon={PlusIcon} variant="simple" tooltip="Create New Product" />
                                </Button>
                            </div>
                        </Flex>
                    </div>
                    <Table className="mt-6">
                        <TableHead>
                            <TableRow>
                                <TableHeaderCell>Name</TableHeaderCell>
                                <TableHeaderCell className="text-right">Category</TableHeaderCell>
                                <TableHeaderCell className="text-right">No. Exterior Images</TableHeaderCell>
                                <TableHeaderCell className="text-right">No. Interior Images</TableHeaderCell>
                                <TableHeaderCell className="text-right">Description</TableHeaderCell>
                                <TableHeaderCell className="text-center">Actions</TableHeaderCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {isLoading && <Spinner></Spinner>}
                            {!isLoading && setProductList(products)}
                        </TableBody>
                    </Table>
                    {
                        hasMore && <div className="flex justify-center mt-6">
                            <Button onClick={() => nextPage()} className="bg-white text-blue-500 w-1/4 h-8">
                                Load More
                            </Button>
                        </div>
                    }
                </Card>
            </TabPanel>
        </>
    );
};

export default Products;