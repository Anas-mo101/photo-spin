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
import { getCategories, deleteCategory } from "../services/categoryServices";
import { useHistory } from "react-router-dom";
import { ICategory } from "../interface";
import ConfirmationDialog from "./ConfirmationDialog";
import { usePrevious } from "../utils/usePrevious";

interface ISearchQuery {
    page: number
    search: string
}

const Categories: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const history = useHistory();
    const [categories, setCategories] = useState<ICategory[]>([]);

    const [hasMore, setHasMore] = useState(false);
    const [search, setSearch] = useState<string>("");
    const [page, setPage] = useState(1);

    const prev = usePrevious<ISearchQuery>({page, search});

    useEffect(() => {
        const fetchVideoData = async () => {
            setIsLoading(true);
            const response = await getCategories(search, page);

            if (prev?.page !== page) {
                setCategories(prevState => ([...prevState, ...response.items]));
            } else {
                setCategories( response.items );
            }

            setHasMore(response.hasMore);
            setIsLoading(false);
        }

        fetchVideoData();
    }, [page, search])

    const nextPage = () => {
        if (hasMore) {
            setPage(page + 1);
        }
    }

    const deleteCategoryAction = async (id: number) => {
        setIsLoading(true);
        await deleteCategory(id);
        const filtered = categories.filter((category) => category.id !== id);
        setCategories(filtered);
        setIsLoading(false);
    }

    const setCategoryList = (categories: Array<ICategory>) => {
        if (!categories || categories.length <= 0) {
            return <></>
        }

        return categories.map((item) => (
            <TableRow key={item.name}>
                <TableCell>{item.name}</TableCell>
                <TableCell className="text-right">{ item.desc.length > 20 ? item.desc.substring(0, 20) + " ..." : item.desc }</TableCell>
                <TableCell className="text-center">
                    <ConfirmationDialog
                        title={"Confrim Category Deletion ?"}
                        desc={"Are you sure you want to delete Category id " + item.id}
                        cancelText={"Cancel Deletion"}
                        confrimText={"Delete Category"}
                        onConfrim={() => deleteCategoryAction(item.id)}
                        trigger={
                            <Button className="bg-white mx-2 w-8 h-8">
                                <Icon icon={TrashIcon} variant="simple" tooltip="Delete Category" />
                            </Button>
                        }
                    />
                    <Button onClick={() => history.push('category?id=' + item.id)} className="bg-white mx-2 w-8 h-8">
                        <Icon icon={EyeIcon} variant="simple" tooltip="View Category Details" />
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
                                <Title> Categories </Title>
                                <Icon icon={InformationCircleIcon} variant="simple" tooltip="List of categories" />
                            </div>
                            <div className="flex items-center gap-2 ">
                                <input
                                    placeholder="search categories ..."
                                    id="search"
                                    name="search"
                                    type="search"
                                    className="rounded-lg h-8 border-blue-500"
                                    onChange={({ target }) => {
                                        setCategories([]);
                                        setPage(1);
                                        setSearch(target.value)
                                    }}
                                />
                                <Button onClick={() => history.push("/category?add=true")} className="bg-white w-8 h-8">
                                    <Icon icon={PlusIcon} variant="simple" tooltip="Create New Category" />
                                </Button>
                            </div>
                        </Flex>
                    </div>
                    <Table className="mt-6">
                        <TableHead>
                            <TableRow>
                                <TableHeaderCell>Name</TableHeaderCell>
                                <TableHeaderCell className="text-right">Description</TableHeaderCell>
                                <TableHeaderCell className="text-center">Actions</TableHeaderCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {isLoading && <Spinner></Spinner>}
                            {!isLoading && setCategoryList(categories)}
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

export default Categories;