import { UniqueIdentifier, DraggableAttributes } from "@dnd-kit/core";
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import { AnimateLayoutChanges, NewIndexGetter } from "@dnd-kit/sortable";
import { Props } from "../components/Sortable";

export interface DashboardAdmin {
    id: number;
    name: string;
    email: string;
    role: string;
}

export interface ICategory {
    id: number;
    name: string;
    desc: string;
}

export interface IProduct {
    id: number;
    name: string;
    desc: string;
    categoryId: number;
    category: ICategory;
    exteriorImages?: IImage[]; 
    interiorImages?: IImage[]; 
    closeUpImages?: IImage[]; 
    createdAt: Date;
    updatedAt: Date;
}

export interface IImage {
    id: number;
    name: string;
    publicUrl: string;
    extention: string;
    width: number;
    height: number;
    order: number;
    exteriorProductId?: number | null; 
    interiorProductId?: number | null; 
    closeupProductId?: number | null; 
    createdAt: Date;
    updatedAt: Date;
}

export interface Paginated<T> {
    count: number;
    hasMore: boolean;
    items: T[]
}

export interface SortableItemProps {
    animateLayoutChanges?: AnimateLayoutChanges;
    image: IImage;
    disabled?: boolean;
    getNewIndex?: NewIndexGetter;
    id: UniqueIdentifier;
    index?: number;
    handle?: boolean;
    useDragOverlay?: boolean;
    onRemove?(id: UniqueIdentifier): void;
    style?(values: any): React.CSSProperties;
    renderItem?(args: any): React.ReactElement;
    wrapperStyle?: Props['wrapperStyle'];
    attributes?: DraggableAttributes;
    listeners?: SyntheticListenerMap | undefined;
    newIndex?: number;
}

export interface IViews {
    date: string;
    viewers: number;
}