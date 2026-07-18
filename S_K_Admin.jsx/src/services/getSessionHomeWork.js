import { axiosInstance } from "./interceptor";

export const getSessionHomeWork = async (sessionId) => {
  const response = await axiosInstance.get("/Session/GetSessionHomeWork", {
    params: {
      SessionId: sessionId,
    },
  });

  return response.data;
};