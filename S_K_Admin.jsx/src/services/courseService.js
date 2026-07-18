import { axiosInstance } from "./interceptor";

export const getCourseList = async ({
  pageNumber = 1,
  rowsOfPage = 10,
  query,
}) => {
  const { data } = await axiosInstance.get("/Course/CourseList", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
     SortingCol:"DESC",
     
    
      ...(query ? { Query: query } : {}),
    },
  });

  return data;
};