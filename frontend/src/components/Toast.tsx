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
        if (isError) {
            toast(message, {
                position: position || "top-right"
            });
        } else {
            toast(message, {
                position: position || "top-right"
            });
        }

    }, [message, position, isError]);

    return (
        <Toaster />
    )
}