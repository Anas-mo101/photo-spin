import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { useQuery } from "../hooks/useQuery";
import toastError from "../errors/toastError";
import { Card, Icon, Title } from "@tremor/react";
import { InformationCircleIcon } from "@heroicons/react/20/solid";
import { ICategory } from "../interface";
import { addCategory, getCategory, updateCategory } from "../services/categoryServices";
import { toast } from "react-toastify";


const Category: React.FC = () => {
    const query = useQuery();
    const [isAdd, setIsAdd] = useState<boolean>(false);
    const history = useHistory();

    const [categoryToEdit, setCategoryToEdit] = useState<ICategory | null>(null);

    const [name, setName] = useState<string>("");
    const [desc, setDesc] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        const add = query.get("add");
        const id = query.get("id");

        const init = async () => {
            if (id) {
                const category = await getCategory(+id);
                setCategoryToEdit(category);
            } else if (add) {
                setIsAdd(true);
            }
        }

        init();
    }, [query])

    const add = async () => {
        setIsLoading(true);

        await addCategory(name, desc);

        setIsLoading(false);

        toast.success("Category Created Succcesfully")
    }

    const edit = async () => {
        if (!categoryToEdit) {
            toastError("Id not defined");
            return;
        }

        let toUpdate: any = { desc, name }

        setIsLoading(true);

        await updateCategory(categoryToEdit.id, {
            ...toUpdate
        });

        setIsLoading(false);

        toast.success("Category Updated Succcesfully")
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();

            if (isAdd) {
                await add();
            } else {
                await edit();
            }

            history.push('/');
        } catch (error) {
            toastError(error)
        }
    }


    return (
        <Card className="mt-6">
            <div className="flex flex-col justify-center items-center">
                <div>
                    <div className="flex">
                        <Title> {isAdd ? "New Category" : "Edit Category"} </Title>
                        <Icon icon={InformationCircleIcon} variant="simple" tooltip={isAdd ? "Add New Category" : "Change Existing Category Details"} />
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
                                    setCategoryToEdit({
                                        ...categoryToEdit!,
                                        name: target.value,
                                    });
                                }

                                setName(target.value)
                            }}
                            type="name"
                            value={isAdd ? name : categoryToEdit?.name}
                            className="block w-full px-4 py-2 mt-2 text-blue-700 bg-white border border-slate-800 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
                        />
                    </div>
                    <div className="mb-2">
                        <label className="block text-sm font-semibold text-gray-800" >
                            Description
                        </label>
                        <textarea
                            onChange={({ target }) => {
                                if (!isAdd) {
                                    setCategoryToEdit({
                                        ...categoryToEdit!,
                                        desc: target.value,
                                    });
                                }

                                setDesc(target.value)
                            }}
                            value={isAdd ? desc : categoryToEdit?.desc}
                            className="block w-full px-4 py-2 mt-2 text-blue-700 bg-white border border-slate-800 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
                        />
                    </div>
                    <div className="mt-6 w-1/2">
                        <button disabled={isLoading} className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 outline outline-offset-2 outline-gray-700">
                            {isLoading ? "Hold on..." : isAdd ? "Add New Category" : "Edit Category"}
                        </button>
                    </div>
                </form>
            </div>
        </Card>
    )
}

export default Category;