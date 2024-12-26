import toastError from "../errors/toastError";
import { Paginated, IProduct, IImage, IViews } from "../interface";
import api from "./apiServices";

const productUrl = "/api/product";

export const getProducts = async (searchParam: string = "", pageNumber: number = 1, cid: string = "",): Promise<Paginated<IProduct>> => {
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

export const addProduct = async (name: string, desc: string, categoryId: number): Promise<IProduct | null> => {
  const payload = {
    name: name,
    desc: desc,
    categoryId: categoryId,
  };

  try {
    const res = await api.post(productUrl, payload);
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
  }
}

export const uploadProductImage = async (
  id: number,
  image: File,
  order: number,
  type: string
): Promise<IImage | { status: string } | null> => {
  try {
    const data = new FormData();
    data.append("image", image);
    const res = await api.post(`${productUrl}/${id}/image`, data, {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      params: {
        order,
        type
      }
    });
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
  }
};


export const updateProduct = async (
  id: number,
  data: {
    name?: string,
    desc?: string,
    categoryId?: number
  }
) => {
  try {
    const res = await api.put(`${productUrl}/${id}`, data);
    return res.data;
  } catch (error) {
    toastError(error);
  }
};

export const getProduct = async (uid: number): Promise<IProduct | null> => {
  try {
    const res = await api.get(`${productUrl}/${uid}`);
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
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

export const deleteProductImage = async (pid: number, iid: number) => {
  try {
    const res = await api.delete(`${productUrl}/${pid}/image/${iid}`);
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
  }
};

export const swapProductImage = async (pid: number, iid: number, to: number) => {
  try {
    const res = await api.post(`${productUrl}/${pid}/image/${iid}/swap`, {
      to 
    });
    return res.data;
  } catch (error) {
    toastError(error);
    return null;
  }
};


export const listProductViews = async (pid: number, from?: string, to?: string) => {
  try {
    const res = await api.get(`${productUrl}/${pid}/view`, {
      params: {
        from,
        to
      }
    });
    return res.data as IViews[];
  } catch (error) {
    toastError(error);
    return null;
  }
};

