import apiClient from "../lib/api-client";

type LoginPayload = {
  username: string
  password: string
}

export const loginApi = async (payload: LoginPayload) => {
  try {
    const res = await apiClient.post("/users/token/access/", payload);
    return res.data;
  } catch (error) {
    console.error("Login API error:", error);
    throw new Error("Login failed");
  }
};

export const refreshTokenApi = (refreshToken: string) => {
  return apiClient.post("/users/token/refresh/", {
    refreshToken,
  });
};