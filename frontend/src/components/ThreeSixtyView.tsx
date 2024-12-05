import React, { useEffect, useRef } from "react";
import CloudImage360 from 'js-cloudimage-360-view';
import { IImage } from "../interface";


interface ThreeSixtyViewProps {
    pid: number
    images: IImage[]
}

const ThreeSixtyView: React.FC<ThreeSixtyViewProps> = ({ pid, images }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const cloudImage360 = new CloudImage360();
        const imageList = images.map((i) => i.publicUrl);

        const config = {
            folder: `${ process.env.REACT_APP_BACKEND_URL ?? 'http://localhost:8080'}/public/${pid}/exterior/`,
            imageListX: JSON.stringify(imageList),
            amountX: imageList.length,
            responsive: 'scaleflex',
            speed: 10,
        };

        if (containerRef.current) {
            cloudImage360.init(containerRef.current, config);
        }

        return () => {
            cloudImage360.destroy();
            while (containerRef.current?.lastElementChild) {
                containerRef.current.removeChild(containerRef.current.lastElementChild);
            }
        };
    }, [images, pid]);

    return (
        <div className="flex justify-center">
            <div
                ref={containerRef}
                style={{ width: '100%', height: '500px' }}
            ></div>
        </div>
    );
};

export default ThreeSixtyView;