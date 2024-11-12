import React, { useEffect, useRef } from "react";
import CloudImage360 from 'js-cloudimage-360-view';
import { Card } from "@tremor/react";

const ThreeSixtyView: React.FC = () => {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const cloudImage360 = new CloudImage360();

        // {
        //     folder: `https://site.com/public/${id}/exterior/`,
        //     imageListX: [
        //         // image file names
        //         ...imageList
        //     ],
        //     amountX: imageList.length,
        //     responsive: 'scaleflex',
        // }

        const config = {
            folder: 'https://scaleflex.cloudimg.io/v7/demo/suv-orange-car-360/',
            filenameX: 'orange-{index}.jpg',
            amountX: 73,
            speed: 80,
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
    }, []);

    return (
        <Card className="flex justify-center my-4">
            <div className="flex justify-center">
                <div
                    ref={containerRef}
                    style={{ width: '100%', height: 'auto' }}
                ></div>
            </div>
        </Card>
    );
};

export default ThreeSixtyView;