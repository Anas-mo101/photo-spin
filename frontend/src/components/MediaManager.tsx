import { Card, Divider, Icon } from "@tremor/react";
import { IImage, IProduct } from "../interface";
import { useDropzone } from 'react-dropzone';
import { useEffect, useState } from "react";
import { cx } from "../utils";
import { ShimmerThumbnail } from "react-shimmer-effects";
import { DocumentIcon, InformationCircleIcon } from "@heroicons/react/20/solid";
import openSocket from "../services/socketService";

import {
    DragEndEvent,
    UniqueIdentifier,
} from '@dnd-kit/core';
import {    
    rectSwappingStrategy,
    arraySwap,
} from '@dnd-kit/sortable';
import { swapProductImage, uploadProductImage } from "../services/productServices";
import toastError from "../errors/toastError";
import { Sortable } from "./Sortable";
import { GridContainer } from "./GridContainer";
import MediaItem from "./MediaItem";
import ThreeSixtyView from "./ThreeSixtyView";
import PanoramaView from "./PanoramaView";
import { toast } from "react-toastify";
import CloseUpView from "./CloseUpView";

interface MediaManagerProps {
    product: IProduct | null;
    reload: Function
}

type UploadType = "exterior" | "interior" | "closeup";

const MediaManager: React.FC<MediaManagerProps> = ({ product, reload }) => {
    const [exteriorImages, setExteriorImages] = useState<IImage[]>([]);
    const [interiorImages, setInteriorImages] = useState<IImage[]>([]);
    const [closeUpImages, setCloseUpImages] = useState<IImage[]>([]);
    const [veiwToggle, setVeiwToggle] = useState<UploadType>("exterior");

    const [isExteriorLoading, setExteriorIsLoading] = useState<boolean>(false);
    const [isInteriorLoading, setIsInteriorLoading] = useState<boolean>(false);
    const [isCloseUpLoading, setCloseUpIsLoading] = useState<boolean>(false);

    useEffect(() => {
        setExteriorImages(product?.exteriorImages ?? [])
        setInteriorImages(product?.interiorImages ?? [])
        setCloseUpImages(product?.closeUpImages ?? [])
    }, [product])

    const { 
        getRootProps,
        getInputProps,
        isDragActive
    } = useDropzone({
        onDrop: (acceptedFiles) => onDropUpload(acceptedFiles, true, "exterior"),
    });

    const {
        getRootProps: getRootPropsInterior,
        getInputProps: getInputPropsInterior,
        isDragActive: isDragActiveInterior
    } = useDropzone({
        onDrop: (acceptedFiles) => onDropUpload(acceptedFiles, true, "interior"),
    });

    const {
        getRootProps: getRootPropsCloseup,
        getInputProps: getInputPropsCloseup,
        isDragActive: isDragActiveCloseup
    } = useDropzone({
        onDrop: (acceptedFiles) => onDropUpload(acceptedFiles, true, "closeup"),
    });

    const onDropUpload = async (acceptedFiles: File[], retry: boolean = false, type: UploadType) => {
        if (!product || acceptedFiles.length < 1) {
            return;
        }

        if (type === "exterior") {
            setExteriorIsLoading(true);
        } else if (type === "interior") {
            setIsInteriorLoading(true);
        } else if (type === "closeup") {
            setCloseUpIsLoading(true);
        }

        const failed: { count: number, image: File }[] = [];

        for (let index = 0; index < acceptedFiles.length; index++) {
            const file = acceptedFiles[index];

            try {
                const continueCount = (() => {
                    switch (type) {
                      case "exterior": return exteriorImages.length;
                      case "interior": return interiorImages.length;
                      case "closeup": return closeUpImages.length;
                    }
                })()

                const image = await uploadProductImage(
                    product.id,
                    file,
                    continueCount + (index + 1),
                    type
                );

                if (!image) {
                    continue;
                }

                if( "status" in image ){
                    toast.info( `Upload Status: ${image.status}` );
                    continue;
                }

                if (type === "exterior") {
                    setExteriorImages((prev) => [...prev, image]);
                }

                if (type === "interior") {
                    setInteriorImages((prev) => [...prev, image]);
                }

                if (type === "closeup") {
                    setCloseUpImages((prev) => [...prev, image]);
                }
            } catch (error) {
                if (retry) {
                    failed.push({ count: index, image: file });
                    toastError("Image upload failed, will try again");
                } else {
                    toastError("Image upload failed");
                }

                continue;
            }
        }


        if (failed.length > 0) {
            for (let index = 0; index < failed.length; index++) {
                const failedFile = failed[index];
    
                const continueCount = (() => {
                    switch (type) {
                      case "exterior": return exteriorImages.length;
                      case "interior": return interiorImages.length;
                      case "closeup": return closeUpImages.length;
                    }
                })()
    
                try {
                    const image = await uploadProductImage(
                        product.id,
                        failedFile.image,
                        continueCount + (failedFile.count + 1),
                        type
                    );
    
                    if (!image) {
                        continue;
                    }
    
                    if( "status" in image ){
                        toast.info( `Upload status: ${image.status}` );
                        continue;
                    }
    
                    if (type === "exterior") {
                        setExteriorImages((prev) => [...prev, image]);
                    }
    
                    if (type === "interior") {
                        setInteriorImages((prev) => [...prev, image]);
                    }
    
                    if (type === "closeup") {
                        setCloseUpImages((prev) => [...prev, image]);
                    }
                } catch (error) {
                    toastError("Image upload failed");
                    continue;
                }
            }
    
        }

        if (type === "exterior") {
            setExteriorIsLoading(false);
        } else if (type === "interior") {
            setIsInteriorLoading(false);
        } else if (type === "closeup") {
            setCloseUpIsLoading(false);
        }
    }

    useEffect(() => {
        if (!product) {
            return;
        }

        const socket = openSocket();
    
        socket.on("connect", () => socket.emit("product", product?.id));
    
        socket.on("product", (data: any) => {
          if (data.action === "startVideoProcessing") {
            setExteriorIsLoading(true);
          }
    
          if (data.action === "endVideoProcessing") {
            reload().then(() => {
                setExteriorIsLoading(false);
            });
          }
        });
    
        return () => {
          socket.disconnect();
        };
    }, [product, reload]);

    if (!product) {
        return (<></>)
    }

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;

        setExteriorIsLoading(true);

        await swapProductImage(product.id, +active.id, +over!.id);

        setExteriorIsLoading(false);
    }

    const onRemoveExterior = (id: UniqueIdentifier) => {
        setExteriorImages((items) => items.filter((item) => item.id !== id))
    }

    const onRemoveInterior = (id: UniqueIdentifier) => {
        setInteriorImages((items) => items.filter((item) => item.id !== id))
    }

    const onRemoveCloseUp = (id: UniqueIdentifier) => {
        setCloseUpImages((items) => items.filter((item) => item.id !== id))
    }

    const buttonToggleStyle = (toggle: boolean) => {
        return toggle ?
            "bg-blue-700 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600" :
            "bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600"
    }

    return (
        <>
            <div className="sm:mx-auto w-11/12">
                <div className="mt-6">
                    {(exteriorImages.length > 0 || interiorImages.length > 0) && (
                        <Card className="my-2">
                            <div className="flex justify-center gap-2">
                                {exteriorImages.length > 0 && (
                                    <button onClick={() => setVeiwToggle("exterior")} className={cx("w-1/4 px-4 py-2 tracking-wide text-white transition-colors duration-200 transform", buttonToggleStyle(veiwToggle === "exterior"))}>
                                        Exterior View
                                    </button>
                                )}
                                {interiorImages.length > 0 && (
                                    <button onClick={() => setVeiwToggle("interior")} className={cx("w-1/4 px-4 py-2 tracking-wide text-white transition-colors duration-200 transform", buttonToggleStyle(veiwToggle === "interior"))}>
                                        Interior View
                                    </button>
                                )}
                                {closeUpImages.length > 0 && (
                                    <button onClick={() => setVeiwToggle("closeup")} className={cx("w-1/4 px-4 py-2 tracking-wide text-white transition-colors duration-200 transform", buttonToggleStyle(veiwToggle === "closeup"))}>
                                        Close Up View
                                    </button>
                                )}
                            </div>
                            <div className="my-6" style={{}}>
                                {(() => {
                                    switch (veiwToggle) {
                                        case "exterior": return ( <ThreeSixtyView pid={product.id} images={exteriorImages} /> );
                                        case "interior": return ( <PanoramaView images={interiorImages} /> );
                                        case "closeup": return ( < CloseUpView images={closeUpImages} /> );
                                    }
                                })()}
                            </div>
                        </Card>
                    )}
                    <div className="col-span-full">
                        <label
                            htmlFor="file-upload-2"
                            className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong"
                        >
                            Exterior Image/Video Upload
                        </label>
                        {isExteriorLoading && (
                            <div className="mt-2">
                                <ShimmerThumbnail height={250} rounded />
                            </div>
                        )}
                        {!isExteriorLoading && (
                            <div
                                {...getRootProps()}
                                className={cx(
                                    isDragActive
                                        ? 'border-tremor-brand bg-tremor-brand-faint dark:border-dark-tremor-brand dark:bg-dark-tremor-brand-faint'
                                        : '',
                                    'mt-2 flex justify-center rounded-tremor-default border border-dashed border-gray-300 px-6 py-20 dark:border-dark-tremor-border',
                                )}
                            >
                                <div>
                                    <DocumentIcon
                                        className="mx-auto h-12 w-12 text-tremor-content-subtle dark:text-dark-tremor-content"
                                        aria-hidden={true}
                                    />
                                    <div className="mt-4 flex text-tremor-default leading-6 text-tremor-content dark:text-dark-tremor-content">
                                        <p>Drag and drop or</p>
                                        <label
                                            htmlFor="file"
                                            className="relative cursor-pointer rounded-tremor-small pl-1 font-medium text-tremor-brand hover:underline hover:underline-offset-4 dark:text-dark-tremor-brand"
                                        >
                                            <span>choose file(s)</span>
                                            <input
                                                {...getInputProps()}
                                                id="file-upload"
                                                name="file-upload"
                                                accept="image/*,video/*"
                                                type="file"
                                                className="sr-only"
                                            />
                                        </label>
                                        <p className="pl-1">to upload</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        <p className="mt-2 text-tremor-label leading-5 text-tremor-content dark:text-dark-tremor-content sm:flex sm:items-center sm:justify-between">
                            <span>Only image and video file types are allowed to upload.</span>
                            <span className="pl-1 sm:pl-0">Max. size per file: 10MB</span>
                        </p>
                        {exteriorImages.length > 0 && (
                            <>
                                <div className="flex items-center mt-6 mb-2">
                                    <h4 className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                                        Current Exterior Image(s)
                                    </h4>
                                    <Icon icon={InformationCircleIcon} variant="simple" tooltip={"Drag images to order"} />
                                </div>

                                <Sortable
                                    adjustScale={true}
                                    items={exteriorImages}
                                    itemCount={exteriorImages.length}
                                    Container={(props: any) => <GridContainer {...props} columns={5} />}
                                    strategy={rectSwappingStrategy}
                                    reorderItems={arraySwap}
                                    getNewIndex={({ id, items, activeIndex, overIndex }) =>
                                        arraySwap(items, activeIndex, overIndex).indexOf(id)
                                    }
                                    onDragEndHook={handleDragEnd}
                                    onRemove={onRemoveExterior}
                                    removable={true}
                                    wrapperStyle={() => ({
                                        width: 140,
                                        height: 140,
                                    })}
                                />
                            </>
                        )}

                    </div>
                </div>

                <Divider />

                <div className="mt-6">
                    <div className="col-span-full">
                        <label
                            htmlFor="file-upload-2"
                            className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong"
                        >
                            Interior Image Upload
                        </label>
                        {isInteriorLoading && (
                            <div className="mt-2">
                                <ShimmerThumbnail height={250} rounded />
                            </div>
                        )}
                        {!isInteriorLoading && (
                            <div
                                {...getRootPropsInterior()}
                                className={cx(
                                    isDragActiveInterior
                                        ? 'border-tremor-brand bg-tremor-brand-faint dark:border-dark-tremor-brand dark:bg-dark-tremor-brand-faint'
                                        : '',
                                    'mt-2 flex justify-center rounded-tremor-default border border-dashed border-gray-300 px-6 py-20 dark:border-dark-tremor-border',
                                )}
                            >
                                <div>
                                    <DocumentIcon
                                        className="mx-auto h-12 w-12 text-tremor-content-subtle dark:text-dark-tremor-content"
                                        aria-hidden={true}
                                    />
                                    <div className="mt-4 flex text-tremor-default leading-6 text-tremor-content dark:text-dark-tremor-content">
                                        <p>Drag and drop or</p>
                                        <label
                                            htmlFor="file"
                                            className="relative cursor-pointer rounded-tremor-small pl-1 font-medium text-tremor-brand hover:underline hover:underline-offset-4 dark:text-dark-tremor-brand"
                                        >
                                            <span>choose file(s)</span>
                                            <input
                                                {...getInputPropsInterior()}
                                                id="file-upload"
                                                name="file-upload"
                                                accept="image/*"
                                                type="file"
                                                className="sr-only"
                                            />
                                        </label>
                                        <p className="pl-1">to upload</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        <p className="mt-2 text-tremor-label leading-5 text-tremor-content dark:text-dark-tremor-content sm:flex sm:items-center sm:justify-between">
                            <span>Only image file types are allowed to upload.</span>
                            <span className="pl-1 sm:pl-0">Max. size per file: 10MB</span>
                        </p>
                        {interiorImages.length > 0 && (
                            <>
                                <h4 className="mt-6 mb-2 text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                                    Current Interior Image(s)
                                </h4>

                                <GridContainer
                                    columns={5}
                                    children={interiorImages.map(
                                        (image) => <MediaItem image={image} id={image.id} onRemove={onRemoveInterior} />
                                    )}
                                />
                            </>
                        )}
                    </div>
                </div>

                <Divider />

                <div className="mt-6">
                    <div className="col-span-full">
                        <label
                            htmlFor="file-upload-2"
                            className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong"
                        >
                            Close Up Image Upload
                        </label>
                        {isCloseUpLoading && (
                            <div className="mt-2">
                                <ShimmerThumbnail height={250} rounded />
                            </div>
                        )}
                        {!isCloseUpLoading && (
                            <div
                                {...getRootPropsCloseup()}
                                className={cx(
                                    isDragActiveCloseup
                                        ? 'border-tremor-brand bg-tremor-brand-faint dark:border-dark-tremor-brand dark:bg-dark-tremor-brand-faint'
                                        : '',
                                    'mt-2 flex justify-center rounded-tremor-default border border-dashed border-gray-300 px-6 py-20 dark:border-dark-tremor-border',
                                )}
                            >
                                <div>
                                    <DocumentIcon
                                        className="mx-auto h-12 w-12 text-tremor-content-subtle dark:text-dark-tremor-content"
                                        aria-hidden={true}
                                    />
                                    <div className="mt-4 flex text-tremor-default leading-6 text-tremor-content dark:text-dark-tremor-content">
                                        <p>Drag and drop or</p>
                                        <label
                                            htmlFor="file"
                                            className="relative cursor-pointer rounded-tremor-small pl-1 font-medium text-tremor-brand hover:underline hover:underline-offset-4 dark:text-dark-tremor-brand"
                                        >
                                            <span>choose file(s)</span>
                                            <input
                                                {...getInputPropsCloseup()}
                                                id="file-upload"
                                                name="file-upload"
                                                accept="image/*"
                                                type="file"
                                                className="sr-only"
                                            />
                                        </label>
                                        <p className="pl-1">to upload</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        <p className="mt-2 text-tremor-label leading-5 text-tremor-content dark:text-dark-tremor-content sm:flex sm:items-center sm:justify-between">
                            <span>Only image file types are allowed to upload.</span>
                            <span className="pl-1 sm:pl-0">Max. size per file: 10MB</span>
                        </p>
                        {closeUpImages.length > 0 && (
                            <>
                                <h4 className="mt-6 mb-2 text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
                                    Current Close Up Image(s)
                                </h4>

                                <GridContainer
                                    columns={5}
                                    children={closeUpImages.map(
                                        (image) => <MediaItem image={image} id={image.id} onRemove={onRemoveCloseUp} />
                                    )}
                                />
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default MediaManager;