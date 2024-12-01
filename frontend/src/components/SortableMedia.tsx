import {  useSortable } from "@dnd-kit/sortable";
import { SortableItemProps } from "../interface";
import { CSS } from '@dnd-kit/utilities';
import MediaItem from "./MediaItem";

const SortableMedia = (props: SortableItemProps) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        newIndex
    } = useSortable({
        id: props.image.id,
        getNewIndex: props.getNewIndex,
        animateLayoutChanges: props.animateLayoutChanges
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
        >
            <MediaItem {...props} listeners={listeners} attributes={attributes} newIndex={newIndex} />
        </div>
    );
}

export default SortableMedia;