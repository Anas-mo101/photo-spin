export interface DashboardAdmin {
    id: number;
    name: string;
    email: string;
    role: string;
}

export interface Category {
    id: number;
    name: string;
    desc: string;
}

export interface Product {
    id: number;
    name: string;
    desc: string;
    categoryId: number;
    category: Category;
    exteriorImages?: Image[]; 
    interiorImages?: Image[]; 
    createdAt: Date;
    updatedAt: Date;
}

export interface Image {
    id: number;
    name: string;
    publicUrl: string;
    extention: string;
    width: number;
    height: number;
    order: number;
    exteriorProductId?: number | null; 
    interiorProductId?: number | null; 
    createdAt: Date;
    updatedAt: Date;
}

export interface Paginated<T> {
    count: number;
    hasMore: boolean;
    items: T[]
}