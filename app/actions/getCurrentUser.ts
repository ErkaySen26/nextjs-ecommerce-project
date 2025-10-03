import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function getSession() {
    return await getServerSession(authOptions)
}

export async function getCurrentUser() {
    try {
        const session = await getSession();

        if (!session?.user?.email) {
            return null
        }

        // Geçici olarak mock user döndürüyoruz
        if (session?.user?.email === "admin@burada.com") {
            return {
                id: "admin-id",
                name: "Admin User",
                email: "admin@burada.com",
                role: "ADMIN",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                emailVerified: null
            }
        }

        return {
            id: session.user.email,
            name: session.user.name || "User",
            email: session.user.email,
            role: "USER",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            emailVerified: null
        }

    } catch (error: any) {
        return null
    }
}