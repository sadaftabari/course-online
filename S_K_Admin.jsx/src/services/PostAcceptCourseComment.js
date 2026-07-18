import { axiosInstance } from "./interceptor";

export const PostAcceptCourseComment = async (CommentCourseId) => {
  const { data } = await axiosInstance.post("/Course/AcceptCourseComment", null, {
    params: {
      CommentCourseId
    }
  });

  return data;
};