import { useRef, useEffect } from "react";


export const usePrevious = <T>(value: any): T | undefined => {
    const ref = useRef<T>();
    useEffect(() => {
        ref.current = value;
    });
    return ref.current;
}