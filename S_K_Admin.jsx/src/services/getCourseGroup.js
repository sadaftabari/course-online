import { axiosInstance } from "./interceptor";

export const getCourseGroup = async ({
 pageNumber = 1,
  rowsOfPage = 10,
  query,
}) => {
  const { data } = await axiosInstance.get("/CourseGroup", {
     params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      ...(query ? { Query: query } : {}),
    },
  });

  return data;
};