import { InformationCircleIcon, PlusIcon, TrashIcon, EyeIcon } from "@heroicons/react/24/solid";

import {
    Card,
    Title,
    TabGroup,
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
import { useHistory } from "react-router-dom";
import { Product } from "../interface";
import ConfirmationDialog from "./ConfirmationDialog";

const Products: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const history = useHistory();
    const [products, setProducts] = useState<Product[]>([]);

    const [hasMore, setHasMore] = useState(false);
    const [search, setSearch] = useState<string>("");
    const [searchCategory, setSearchCategory] = useState<string>("");
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchVideoData = async () => {
            setIsLoading(true)
            const response = await getProducts(search, page);
            setProducts(prevState => ([...prevState, ...response.items]))
            setHasMore(response.hasMore)
            setIsLoading(false)
        }

        fetchVideoData();
    }, [page, search, searchCategory])

    const nextPage = () => {
        if (hasMore) {
            setPage(page + 1);
        }
    }

    const deleteProductAction = async (id: number) => {
        setIsLoading(true);
        await deleteProduct(id);
        const filtered = products.filter((product) => product.id !== id);
        setProducts(filtered);
        setIsLoading(false);
    }

    const setProductList = (products: Array<Product>) => {
        if (!products || products.length <= 0) {
            return <></>
        }

        return products.map((item) => (
            <TableRow key={item.name}>
                <TableCell>{item.name}</TableCell>
                <TableCell className="text-right">{item.category.name}</TableCell>
                <TableCell className="text-right">{item.exteriorImages && item.exteriorImages?.length >= 1 ? "Yes" : "No"}</TableCell>
                <TableCell className="text-right">{item.interiorImages && item.interiorImages?.length >= 1 ? "Yes" : "No"}</TableCell>
                <TableCell className="text-right">{item.desc.length > 20 ? item.desc.substring(0, 19) : item.desc}</TableCell>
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
                            <div className="flex flex-1">
                                <Title> Products </Title>
                                <Icon icon={InformationCircleIcon} variant="simple" tooltip="List of products" />
                            </div>
                            <div className="flex items-center gap-2 ">
                                <input
                                    placeholder="search products ..."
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
                                <Button onClick={() => history.push("/product?add=true")} className="bg-white w-8 h-8">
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
                                <TableHeaderCell className="text-right">Exterior Images</TableHeaderCell>
                                <TableHeaderCell className="text-right">Interior Images</TableHeaderCell>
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