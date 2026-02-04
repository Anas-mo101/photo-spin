import React from "react";
import { ArrowLeftStartOnRectangleIcon, UserIcon, ArrowLeftIcon, HomeIcon } from "@heroicons/react/20/solid";

import {
    Title,
    Text,
    Icon,
    Button
} from "@tremor/react";
import { useAuthContext } from "../context/AuthContext";
import { useHistory } from "react-router-dom";

const Header: React.FC = () => {
    const { user, handleLogout } = useAuthContext();
    const history = useHistory();

    return (
        <div className="flex justify-between">
            <div className="flex gap-2 items-center">
                <Button onClick={() => history.goBack()} className="bg-white mx-2 w-8 h-8">
                    <Icon icon={ArrowLeftIcon} variant="simple" tooltip="Go Back" />
                </Button>
                <Button onClick={() => history.push("/")} className="bg-white mx-2 w-8 h-8">
                    <Icon icon={HomeIcon} variant="simple" tooltip="Home" />
                </Button>

            </div>

            <div>
                <Title>Dashboard</Title>
                <Text>Welcome, {user?.name} </Text>
            </div>

            <div>
                <Button onClick={() => history.push("/profile")} className="bg-white mx-2 w-8 h-8">
                    <Icon icon={UserIcon} variant="simple" tooltip="Profile" />
                </Button>

                <Button onClick={() => handleLogout()} className="bg-white mx-2 w-8 h-8">
                    <Icon icon={ArrowLeftStartOnRectangleIcon} variant="simple" tooltip="Logout" />
                </Button>
            </div>
        </div>
    );
};

export default Header