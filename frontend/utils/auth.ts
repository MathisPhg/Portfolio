import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function requireAuth() {
    const cookieStore = await cookies();
    const cookie = cookieStore.toString();

    const response = await fetch(
        "http://localhost:3000/auth/me",
        {
            headers: {
                Cookie: cookie
            },
            cache: "no-store"
        }
    );

    if (!response.ok) {
        redirect("/login");
    }

    return await response.json();
}



