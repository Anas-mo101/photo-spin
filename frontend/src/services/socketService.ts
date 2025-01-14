import openSocket from "socket.io-client";

function connectToSocket() {
    return openSocket(process.env.REACT_APP_BACKEND_URL);
}

export default connectToSocket;