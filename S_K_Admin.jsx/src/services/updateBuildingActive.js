import { axiosInstance } from "./interceptor";

export const updateBuildingActive = async ({ id, active }) => {
  const { data } = await axiosInstance.put("/Building/Active", {
    id,
    active,
  });

  return data;
};