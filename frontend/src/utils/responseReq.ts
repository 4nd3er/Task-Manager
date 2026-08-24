export const response = (message: string | {}, isError: boolean = false) => {
    return new Response(JSON.stringify({ [!isError ? "message" : "error"]: message }), {
        headers: { "Content-Type": "application/json" },
    });
}