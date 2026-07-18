// services/getTermList.js

import { axiosInstance } from "./interceptor";

export const getTermList = async () => {
  const { data } = await axiosInstance.get("/Term");

  return data;
};