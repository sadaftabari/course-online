// services/getTermList.js

import { axiosInstance } from "./interceptor";

export const getStatusList = async () => {
  const { data } = await axiosInstance.get("/Status");

  return data;
};