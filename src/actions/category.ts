"use server";
import { cookies } from "next/headers";

export async function createCategory(formData: FormData) {
  try {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const image = formData.get("image") as string;
    const bannerImage = formData.get("bannerImage") as string;

    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken");

    if (!token) {
      return {
        success: false,
        error: "Authentication token not found. Please login first.",
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/categories`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token.value}`,
        },
        body: JSON.stringify({
          title,
          description,
          image,
          bannerImage,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || "Failed to create category",
      };
    }

    return { success: true, data };
  } catch (error) {
    console.error(error);
    return { success: false, error: "An unexpected error occurred" };
  }
}
