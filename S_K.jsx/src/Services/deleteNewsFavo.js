import { axiosInstance } from "./interceptor";

export const deleteNewsFavo = async (NewsFavoriteId) => {
  const { data } = await axiosInstance.delete(
    "/News/DeleteFavoriteNews",
    {
      data: {
        deleteEntityId: NewsFavoriteId,
      },
    }
  );

  return data;
};