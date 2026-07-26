import { axiosInstance } from "./interceptor";

export const getCourseCommentManagement = async ({
  PageNumber = 1,
  RowsOfPage = 10,
  SortingCol,
  SortType,
  Query,
  Accept,
  TeacherId,
  userId
}) => {
  const params = {
    PageNumber,
    RowsOfPage
  };

  if (SortingCol) params.SortingCol = SortingCol;
  if (SortType) params.SortType = SortType;
  if (Query) params.Query = Query;
  if (Accept !== undefined && Accept !== "") params.Accept = Accept;
  console.log("params",params);
  
  if (TeacherId) params.TeacherId = TeacherId;
  if (userId) params.userId = userId;

  const { data } = await axiosInstance.get("/Course/CommentManagment", {
    params
  });

  return data;
};