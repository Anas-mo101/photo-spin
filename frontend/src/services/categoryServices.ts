import toastError from "../errors/toastError";
import { Paginated, ICategory } from "../interface";
import api from "./apiServices";

const categoryUrl = "/api/category";

export const getCategories = async (searchParam: string = "", pageNumber: number = 1): Promise<Paginated<ICategory>> => {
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

export const addCategory = async (name: string, desc: string) => {
  const payload = {
    name: name,
    desc: desc
  };

  try {
    const res = await api.post(categoryUrl, payload);
    return res.data;
  } catch (error) {
    toastError(error);
  }
}

export const updateCategory = async (
  id: number,
  data: {
    name?: string,
    desc?: string
  }
) => {
  try {
    const res = await api.put(`${categoryUrl}/${id}`, data);
    return res.data;
  } catch (error) {
    toastError(error);
  }
};

export const getCategory = async (uid: number): Promise<ICategory | null> => {
  try {
    const res = await api.get(`${categoryUrl}/${uid}`);
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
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

