import toastError from "../errors/toastError";
import { Paginated, Product } from "../interface";
import api from "./apiServices";

const productUrl = "http://localhost:8080/api/product";

export const getProducts = async (searchParam: string = "", pageNumber: number = 1, cid: string = "",): Promise<Paginated<Product>> => {
  try {
    const res = await api.get(productUrl, {
      params: {
        pageNumber,
        name: searchParam,
        categoryId: cid
      }
    }
    );

    return {
      count: res.data.count,
      hasMore: res.data.hasMore,
      items: res.data.products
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

export const deleteProduct = async (uid: number) => {
  try {
    const res = await api.delete(`${productUrl}/${uid}`);
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
  }
};

