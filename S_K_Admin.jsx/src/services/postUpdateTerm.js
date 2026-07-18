// services/createTerm.js

import { axiosInstance } from "./interceptor";


export const postUpdateTerm = async (termData) => {
  const { data } = await axiosInstance.put("/Term", termData);
  return data;
};