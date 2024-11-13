import toastError from "../errors/toastError";
import { Paginated, Category } from "../interface";
import api from "./apiServices";

const categoryUrl = "http://localhost:8080/api/category";

export const getCategories = async (searchParam: string = "", pageNumber: number = 1): Promise<Paginated<Category>> => {
  try {
    const res = await api.get(categoryUrl, {
      params: {
        pageNumber,
        name: searchParam
      }
    }
    );

    return {
      count: res.data.count,
      hasMore: res.data.hasMore,
      items: res.data.categories
    };
  } catch (error) {
    toastError(error);
    return {
      hasMore: false,
      count: 0,
      items: []
    };
  }
};

export const deleteCategory = async (uid: number) => {
  try {
    const res = await api.delete(`${categoryUrl}/${uid}`);
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
  }
};

