import { axiosInstance } from "./interceptor";

export const DeleteFavoriteNews = async (favoriteId) => {
    console.log("favoriteId",favoriteId)
  const { data } = await axiosInstance.delete(
    "/News/DeleteFavoriteNews",
    {
      data: {
        deleteEntityId: favoriteId,
      },
    }
  );

  return data;
};