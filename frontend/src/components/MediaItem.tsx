import { DocumentIcon, TrashIcon } from "@heroicons/react/20/solid"
import { SortableItemProps } from "../interface"
import { deleteProductImage } from "../services/productServices"
import ConfirmationDialog from "./ConfirmationDialog"
import ImageWithFallback from "./ImageWithFallback"


const MediaItem = (props: SortableItemProps) => {

    const remove = async () => {
        await deleteProductImage(props.image.exteriorProductId ?? props.image.interiorProductId ?? 0, props.image.id)
        if (props.onRemove) {
            props.onRemove(props.image.id)
        }
    }

    return (
        <div
            key={props.image.id}
            className="relative h-48 w-auto rounded-tremor-default border border-tremor-border bg-tremor-background p-4 shadow-tremor-input dark:border-dark-tremor-border dark:bg-dark-tremor-background dark:shadow-dark-tremor-input"
        >
            <div className="flex flex-col" {...props.attributes} {...props.listeners}>
                <span className="flex h-32 w-auto mb-2 shrink-0 items-center justify-center rounded-tremor-small bg-tremor-background-subtle dark:bg-dark-tremor-background-subtle">
                    <ImageWithFallback
                        src={props.image.publicUrl}
                        alt={props.image.name}
                        fallback={
                            <DocumentIcon
                                className="size-5 text-tremor-content-emphasis dark:text-dark-tremor-content-emphasis"
                                aria-hidden={true}
                            />
                        }
                        className="h-28 w-auto"
                    />
                </span>
                <div>
                    { props.newIndex != null && (
                        <p className="text-tremor-label font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                            Order: {(props.newIndex + 1)}
                        </p>
                    ) }

                    <p className="mt-0.5 text-tremor-label text-tremor-content dark:text-dark-tremor-content">
                        {props.image.width} x {props.image.height}
                    </p>
                </div>
            </div>

            <div className="absolute right-2 -translate-y-1/2" style={{ top: "88%" }}>
                <ConfirmationDialog
                    title={"Confrim Image Deletion ?"}
                    desc={"Are you sure you want to delete image id " + props.image.id}
                    cancelText={"Cancel Deletion"}
                    confrimText={"Delete Image"}
                    onConfrim={() => remove()}
                    trigger={
                        <button
                            type="button"
                            className="rounded-tremor-small p-2 text-tremor-content-subtle hover:text-tremor-content dark:text-dark-tremor-content-subtle hover:dark:text-tremor-content"
                            aria-label="Remove file"
                        >
                            <TrashIcon className="size-5 shrink-0" aria-hidden={true} />
                        </button>
                    }
                />
            </div>
        </div>
    )
}

export default MediaItem;