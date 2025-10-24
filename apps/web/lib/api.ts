import { useUserStore } from "@store/userStore";

export async function apiClient(path: string, method = "GET", body?: any) {
  const { session } = useUserStore.getState();
  const token = session?.access_token;

  console.log(`${process.env.NEXT_PUBLIC_BITBACK_API_URL}${path}`);
  const res = await fetch(`${process.env.NEXT_PUBLIC_BITBACK_API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json();
}
