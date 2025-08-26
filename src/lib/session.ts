import { cookies } from "next/headers";

export async function getSession() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken");
  const user = cookieStore.get("user");
  if (!accessToken || !user) {
    return null;
  }
  return {
    accessToken: accessToken.value,
    user: JSON.parse(user.value),
  };
}
