import { axiosInstance } from "./interceptor";

export const getCourseReplyComments = async (CourseId, CommentId) => {
      console.log(3333,CourseId);
      console.log(33,CommentId);
  const { data } = await axiosInstance.get(
    `/Course/GetCourseReplyCommnets/${CourseId}/${CommentId}`
  );

  return data;

  
};