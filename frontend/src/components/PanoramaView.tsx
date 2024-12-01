import { useRef, useEffect, useState, useMemo } from "react";
import { IImage } from "../interface";
import { Viewer } from '@photo-sphere-viewer/core';
import "@photo-sphere-viewer/core/index.css"
import { Button, Icon } from "@tremor/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";

interface PanoramaViewProps {
    images: IImage[]
}

const PanoramaView: React.FC<PanoramaViewProps> = ({ images }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [currentImage, setCurrentImage] = useState<IImage>(() => images[0]);

    const [gotNext, setGotNext] = useState<boolean>(false);
    const [gotPrev, setGotPrev] = useState<boolean>(false);

    useEffect(() => {
        if (images.length >= 2) {
            setGotNext(true)
        }
    }, []);

    useEffect(() => {
        if (containerRef.current) {
            const viewer = new Viewer({
                container: containerRef.current,
                panorama: currentImage.publicUrl,
            });

            viewer.navbar.destroy()
        }

        return () => {
            while (containerRef.current?.lastElementChild) {
                containerRef.current.removeChild(containerRef.current.lastElementChild);
            }
        };
    }, [images, currentImage]);

    const goNext = () => {
        const index = images.findIndex((i) => currentImage.id === i.id);

        if (index === -1) {
            return;
        }

        const nextIndex = index + 1;
        if (nextIndex < images.length) {
            const nextImage = images[nextIndex];
            setCurrentImage(nextImage);

            setGotNext(nextIndex + 1 < images.length);
            setGotPrev(true);
        }
    };

    const goBack = () => {
        const index = images.findIndex((i) => currentImage.id === i.id);

        if (index === -1) {
            return;
        }

        const prevIndex = index - 1;

        if (prevIndex >= 0) {
            const prevImage = images[prevIndex];
            setCurrentImage(prevImage);

            setGotPrev(prevIndex - 1 >= 0);
            setGotNext(true);
        }
    };

    return (
        <div className="flex justify-center items-center">
            {
                gotPrev == true ? (
                    <Button onClick={() => goBack()} className="bg-white mx-2 w-8 h-8">
                        <Icon icon={ChevronLeftIcon} variant="simple" tooltip="Previous" />
                    </Button>
                ) :
                    (
                        <div className="mx-2 w-8 h-8"></div>
                    )
            }
            <div style={{ width: "100%", height: "500px" }} ref={containerRef}> </div>
            {
                gotNext == true ? (
                    <Button onClick={() => goNext()} className="bg-white mx-2 w-8 h-8">
                        <Icon icon={ChevronRightIcon} variant="simple" tooltip="Next" />
                    </Button>
                ) :
                    (
                        <div className="mx-2 w-8 h-8"></div>
                    )
            }
        </div>
    );
};

export default PanoramaView;