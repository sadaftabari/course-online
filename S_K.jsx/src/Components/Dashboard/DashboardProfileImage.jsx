import { Menu, Plus } from "lucide-react";
import React, { useRef, useState } from "react";
import { AddProfileImage } from "../../Services/AddProfileImage";
import { toast } from "react-toastify";
import { MoreVertical } from "lucide-react";
import { GetUserDetail } from "../../Services/GetUserDetail";
import { PostSelectedProfileImage } from "../../Services/PostSelectedProfileImage";
import { DeleteProfileImage } from "../../Services/DeleteProfileImage";
import { useQueryClient } from "@tanstack/react-query";
export const DashboardProfileImage = ({ userData, setUserData }) => {
  const [openMenu, setOpenMenu] = useState(null);
  console.log(1111, userData);

  const fileInputRef = useRef(null);
  const queryClient = useQueryClient();
  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleChange = async (e) => {
    try {
      const file = e.target.files[0];

      if (!file) return;

      await AddProfileImage(file);

      const newUserData = await GetUserDetail();

      setUserData(newUserData);

      toast.success("پروفایل جدید ثبت شد");
    } catch (error) {
      toast.error("خطا در ثبت پروفایل جدید");
    }
  };

  const handleSelect = async (selectpicId) => {
    await PostSelectedProfileImage(selectpicId);

    const newUserData = await GetUserDetail();
    setUserData(newUserData);
    queryClient.setQueryData(["userDetail"], newUserData);
    toast.success("عکس پروفایل با موفقیت تغییر کرد");
    setOpenMenu(null);
  };

  const handleDelete = async (itemId) => {
    console.log("itemId", itemId);
    await DeleteProfileImage(itemId);
    const newUserData = await GetUserDetail();
    setUserData(newUserData);
    setOpenMenu(null);
    toast.success("عکس پروفایل با موفقیت حذف شد");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

      {/* Add Button */}
      <button
        onClick={handleClick}
        className="aspect-square w-full rounded-4xl border border-dashed flex flex-col items-center justify-center"
      >
        <span className="w-8 aspect-square rounded-full border bg-blue-50 border-[#1F96E6] flex justify-center items-center">
          <Plus color="blue" />
        </span>
        <span>افزودن عکس جدید</span>
      </button>


      <input
        type="file"
        ref={fileInputRef}
        onChange={handleChange}
        className="hidden"
      />


      {userData?.userPicture?.map((item) => (
        <div
          key={item.id}
          className="relative aspect-square w-full rounded-4xl border overflow-hidden"
        >
          <img
            src={item.puctureAddress}
            alt=""
            className="w-full h-full object-cover"
          />

          <button
            onClick={() =>
              setOpenMenu(openMenu === item.id ? null : item.id)
            }
            className="absolute left-3 bottom-3 bg-white rounded-full p-1 shadow"
          >
            <MoreVertical size={18} />
          </button>

          {openMenu === item.id && (
            <div className="absolute left-3 bottom-12 bg-white rounded-xl shadow-lg border overflow-hidden z-10">
              <button
                onClick={() => handleSelect(item.id)}
                className="block w-full text-right px-4 py-2 hover:bg-gray-100"
              >
                انتخاب عکس
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="block w-full text-right px-4 py-2 text-red-500 hover:bg-gray-100"
              >
                حذف عکس
              </button>
            </div>
          )}
        </div>
      ))}

    </div>
  );
};