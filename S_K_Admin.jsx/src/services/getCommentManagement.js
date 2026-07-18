import { axiosInstance } from "./interceptor";

export const getCommentManagement = async ({
  pageNumber = 1,
  rowsOfPage = 10,
  sortingCol = "DESC",
  sortType = "InsertDate",
  query = "",
  accept,
  teacherId,
  userId,
}) => {
  const { data } = await axiosInstance.get("/Course/CommentManagment", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      SortingCol: sortingCol,
      SortType: sortType,
      Query: query,
      Accept: accept,
      TeacherId: teacherId,
      userId: userId,
    },
  });

  return data;
};