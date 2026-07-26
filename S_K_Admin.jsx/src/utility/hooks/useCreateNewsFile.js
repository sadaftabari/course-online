import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../../services/interceptor";
// مسیر axios instance پروژه‌تون رو اینجا جایگزین کنید
// (مثلا همون چیزی که در useCreateNews / useUpdateNews استفاده شده)

/**
 * @param {Object} params
 * @param {string|number} params.newsId
 * @param {File|File[]} params.files - یک فایل یا آرایه‌ای از فایل‌ها
 * @param {string} [params.rootPath] - مسیرهای قبلی به صورت "path1,path2" (اگر endpoint نیاز داره)
 */
const createNewsFile = async ({ newsId, files, rootPath }) => {
  const formData = new FormData();
  formData.append("NewsId", newsId);

  if (Array.isArray(files)) {
    files.forEach((file) => formData.append("Files", file));
  } else {
    formData.append("Files", files);
  }

  if (rootPath !== undefined && rootPath !== null) {
    formData.append("rootPath", rootPath);
  }

  const { data } = await axiosInstance.post(
    "/News/CreateNewsFile",
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
    }
  );

  return data;
};

export const useCreateNewsFile = () => {
  return useMutation({
    mutationFn: createNewsFile,
  });
};