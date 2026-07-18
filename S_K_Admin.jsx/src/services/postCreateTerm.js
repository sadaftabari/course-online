// services/createTerm.js

import { axiosInstance } from "./interceptor";


export const postCreateTerm = async (termData) => {
  const { data } = await axiosInstance.post("/Term", termData);
  return data;
};