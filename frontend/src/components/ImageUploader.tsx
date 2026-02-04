import { useDropzone } from "react-dropzone";
import { cx } from "../utils";
import { DocumentIcon, InformationCircleIcon } from "@heroicons/react/20/solid";
import { ShimmerThumbnail } from "react-shimmer-effects";
import { IImage } from "../interface";
import { Sortable } from "./Sortable";
import { GridContainer } from "./GridContainer";
import { rectSwappingStrategy, arraySwap } from "@dnd-kit/sortable";
import { DragEndEvent, UniqueIdentifier } from "@dnd-kit/core";
import { Icon } from "@tremor/react";
import MediaItem from "./MediaItem";

interface ImageUploaderProps {
    type: "exterior" | "interior" | "closeup";
    images: IImage[];
    isLoading: boolean;
    onDrop: (acceptedFiles: File[], type: "exterior" | "interior" | "closeup") => void;
    onRemove: (id: UniqueIdentifier) => void;
    onDragEnd?: (event: DragEndEvent) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
    type,
    images,
    isLoading,
    onDrop,
    onRemove,
    onDragEnd,
}) => {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: (acceptedFiles) => onDrop(acceptedFiles, type),
    });

    const isSortable = type === "exterior";

    return (
        <div className="mt-6">
            <div className="col-span-full">
                <label
                    htmlFor="file-upload"
                    className="text-tremor-default font-medium text-tremor-content-strong"
                >
                    {`${type.charAt(0).toUpperCase() + type.slice(1)} Image${type === "exterior" ? "/Video" : ""} Upload`}
                </label>
                {isLoading && (
                    <div className="mt-2">
                        <ShimmerThumbnail height={250} rounded />
                    </div>
                )}
                {!isLoading && (
                    <div
                        {...getRootProps()}
                        className={cx(
                            isDragActive ? "border-tremor-brand bg-tremor-brand-faint" : "",
                            "mt-2 flex justify-center rounded-tremor-default border border-dashed border-gray-300 px-6 py-20"
                        )}
                    >
                        <div>
                            <DocumentIcon
                                className="mx-auto h-12 w-12 text-tremor-content-subtle"
                                aria-hidden={true}
                            />
                            <div className="mt-4 flex text-tremor-default leading-6 text-tremor-content">
                                <p>Drag and drop or</p>
                                <label
                                    htmlFor="file"
                                    className="relative cursor-pointer rounded-tremor-small pl-1 font-medium text-tremor-brand hover:underline hover:underline-offset-4"
                                >
                                    <span>choose file(s)</span>
                                    <input
                                        {...getInputProps()}
                                        id="file-upload"
                                        name="file-upload"
                                        accept={`image/*${type === "exterior" ? ",video/*" : ""}`}
                                        type="file"
                                        className="sr-only"
                                    />
                                </label>
                                <p className="pl-1">to upload</p>
                            </div>
                        </div>
                    </div>
                )}
                <p className="mt-2 text-tremor-label leading-5 text-tremor-content sm:flex sm:items-center sm:justify-between">
                    <span>Only image {type === "exterior" && "and video"} file types are allowed to upload.</span>
                    <span className="pl-1 sm:pl-0">Max. size per file: 50MB</span>
                </p>
                {images.length > 0 && (
                    <>
                        <div className="flex items-center mt-6 mb-2">
                            <h4 className="text-tremor-default font-medium text-tremor-content-strong">
                                {`Current ${type.charAt(0).toUpperCase() + type.slice(1)} Image(s)`}
                            </h4>
                            {isSortable && (
                                <Icon icon={InformationCircleIcon} variant="simple" tooltip={"Drag images to order"} />
                            )}
                        </div>

                        {isSortable && onDragEnd ? (
                            <Sortable
                                adjustScale={true}
                                items={images}
                                itemCount={images.length}
                                Container={(props: any) => <GridContainer {...props} columns={5} />}
                                strategy={rectSwappingStrategy}
                                reorderItems={arraySwap}
                                getNewIndex={({ id, items, activeIndex, overIndex }) =>
                                    arraySwap(items, activeIndex, overIndex).indexOf(id)
                                }
                                onDragEndHook={onDragEnd}
                                onRemove={onRemove}
                                removable={true}
                                wrapperStyle={() => ({
                                    width: 140,
                                    height: 140,
                                })}
                            />
                        ) : (
                            <GridContainer
                                columns={5}
                                children={images.map((image) => (
                                    <MediaItem image={image} id={image.id} onRemove={onRemove} />
                                ))}
                            />
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
