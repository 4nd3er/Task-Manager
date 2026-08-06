import { useEffect } from "preact/hooks";
import toast, { Toaster } from "react-hot-toast";

interface Props {
    message?: string;
    position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
    isError?: boolean;
}

export default function Toast({ message, position, isError }: Props) {
    useEffect(() => {
        if (!message) return;
        toast(message, {
            position: position || "top-right",
            style: {
                color: isError ? '#F00' : '#008236'
            }
        });

    }, [message, position, isError]);

    return <Toaster />;
}