import { Card, Divider } from "@tremor/react";
import { IImage, IProduct } from "../interface";
import { useEffect, useState } from "react";
import { cx } from "../utils";
import openSocket from "../services/socketService";
import { DragEndEvent, UniqueIdentifier } from '@dnd-kit/core';
import { swapProductImage, uploadProductImage } from "../services/productServices";
import toastError from "../errors/toastError";
import ThreeSixtyView from "./ThreeSixtyView";
import PanoramaView from "./PanoramaView";
import { toast } from "react-toastify";
import CloseUpView from "./CloseUpView";
import ImageUploader from "./ImageUploader";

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

    const onDropUpload = async (acceptedFiles: File[], type: UploadType) => {
        if (!product || acceptedFiles.length < 1) {
            return;
        }

        const setLoading = (loading: boolean) => {
            switch (type) {
                case "exterior": setExteriorIsLoading(loading); break;
                case "interior": setIsInteriorLoading(loading); break;
                case "closeup": setCloseUpIsLoading(loading); break;
            }
        }

        setLoading(true);

        const uploadPromises = acceptedFiles.map(async (file, index) => {
            try {
                const continueCount = (() => {
                    switch (type) {
                        case "exterior": return exteriorImages.length;
                        case "interior": return interiorImages.length;
                        case "closeup": return closeUpImages.length;
                    }
                })();

                const image = await uploadProductImage(
                    product.id,
                    file,
                    continueCount + (index + 1),
                    type
                );

                if ("status" in image) {
                    toast.info(`Upload Status: ${image.status}`);
                    return null;
                }

                return image;
            } catch (error) {
                toastError(error);
                return null;
            }
        });

        const images = await Promise.all(uploadPromises);
        const validImages = images.filter((image) => image !== null) as IImage[];

        switch (type) {
            case "exterior": setExteriorImages((prev) => [...prev, ...validImages]); break;
            case "interior": setInteriorImages((prev) => [...prev, ...validImages]); break;
            case "closeup": setCloseUpImages((prev) => [...prev, ...validImages]); break;
        }

        setLoading(false);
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

    const onRemove = (id: UniqueIdentifier, type: UploadType) => {
        switch (type) {
            case "exterior": setExteriorImages((items) => items.filter((item) => item.id !== id)); break;
            case "interior": setInteriorImages((items) => items.filter((item) => item.id !== id)); break;
            case "closeup": setCloseUpImages((items) => items.filter((item) => item.id !== id)); break;
        }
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
                            <div className="flex justify-center gap-4">
                                {exteriorImages.length > 0 && (
                                    <button onClick={() => setVeiwToggle("exterior")} className={cx("w-1/4 px-4 py-2 tracking-wide text-white transition-colors duration-200 transform outline outline-offset-2 outline-gray-700", buttonToggleStyle(veiwToggle === "exterior"))}>
                                        Exterior View
                                    </button>
                                )}
                                {interiorImages.length > 0 && (
                                    <button onClick={() => setVeiwToggle("interior")} className={cx("w-1/4 px-4 py-2 tracking-wide text-white transition-colors duration-200 transform outline outline-offset-2 outline-gray-700", buttonToggleStyle(veiwToggle === "interior"))}>
                                        Interior View
                                    </button>
                                )}
                                {closeUpImages.length > 0 && (
                                    <button onClick={() => setVeiwToggle("closeup")} className={cx("w-1/4 px-4 py-2 tracking-wide text-white transition-colors duration-200 transform outline outline-offset-2 outline-gray-700", buttonToggleStyle(veiwToggle === "closeup"))}>
                                        Close Up View
                                    </button>
                                )}
                            </div>
                            <div className="my-6" style={{}}>
                                {(() => {
                                    switch (veiwToggle) {
                                        case "exterior": return (<ThreeSixtyView pid={product.id} images={exteriorImages} />);
                                        case "interior": return (<PanoramaView images={interiorImages} />);
                                        case "closeup": return (< CloseUpView images={closeUpImages} />);
                                    }
                                })()}
                            </div>
                        </Card>
                    )}
                    <ImageUploader
                        type="exterior"
                        images={exteriorImages}
                        isLoading={isExteriorLoading}
                        onDrop={onDropUpload}
                        onRemove={(id) => onRemove(id, "exterior")}
                        onDragEnd={handleDragEnd}
                    />
                </div>

                <Divider />

                <ImageUploader
                    type="interior"
                    images={interiorImages}
                    isLoading={isInteriorLoading}
                    onDrop={onDropUpload}
                    onRemove={(id) => onRemove(id, "interior")}
                />

                <Divider />

                <ImageUploader
                    type="closeup"
                    images={closeUpImages}
                    isLoading={isCloseUpLoading}
                    onDrop={onDropUpload}
                    onRemove={(id) => onRemove(id, "closeup")}
                />
            </div>
        </>
    )
}

export default MediaManager;
