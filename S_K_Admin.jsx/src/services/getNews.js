import { axiosInstance } from "./interceptor";

export const getNews = async ({
  pageNumber = 1,
  rowsOfPage = 10,
  query,
}) => {
  const { data } = await axiosInstance.get("/News", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      ...(query ? { Query: query } : {}),
    },
  });

  return data;
};