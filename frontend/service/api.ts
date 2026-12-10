const API_URL = "http://localhost:3000";

export async function fetchData<T>(endpoint: string): Promise<T> {
    try {
        const response = await fetch(`${API_URL}/${endpoint}`);

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data: T = await response.json();

        return data;

    } catch (error) {
        console.error("Erreur API :", error);
        throw error;
    }
}