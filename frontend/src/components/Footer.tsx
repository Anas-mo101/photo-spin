import React from "react";

import {
    Text,
} from "@tremor/react";

const Footer : React.FC = () => {
    return (
        <div className="flex justify-center mb-4">
            <Text> 
                © 2024 TanyeJE Spin, All Rights Reserved. Powered By 
                <a href="https://anmo.space/" className="text-inherit hover:text-blue"> Anmo </a>
            </Text>
        </div>
    );
};

export default Footer