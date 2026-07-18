import { axiosInstance } from "./interceptor";

export const getCourseLevels = async ({
  pageNumber = 1,
  rowsOfPage = 10,
  query,
}) => {
  const { data } = await axiosInstance.get(
    "/CourseLevel/GetAllCourseLevel", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      ...(query ? { Query: query } : {}),
    },
  }
  );

  return data;
};