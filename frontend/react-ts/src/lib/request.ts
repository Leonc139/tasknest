export const request = async (url: string, options?: RequestInit): Promise<Response> => {
    try {
        return await fetch(url, { ...options, credentials: "include" });
    } catch {
        throw new Error("Tidak dapat terhubung ke server");

    }
}