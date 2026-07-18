import { axiosInstance } from "./interceptor";

async function GetNewsComments(NewsId) {
  try {
    console.log("newsId:", NewsId);

    const { data } = await axiosInstance.get(
      "/News/GetNewsComments",
      {
        params: {
          NewsId,
        },
      }
    );

    console.log("data:", data);
    return data;
  } catch (error) {
    console.error("Error fetching GetNewsComments:", error);
    throw error;
  }
}

export { GetNewsComments };