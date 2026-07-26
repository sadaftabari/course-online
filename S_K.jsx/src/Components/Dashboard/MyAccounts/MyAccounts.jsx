// MyAccounts.jsx
import React, { useEffect, useState } from "react";
import { Plus, Power, User, CheckCircle2, Trash } from "lucide-react";
import moment from "moment-jalaali";
import { useGetMyAccounts } from "../../../Hooks/useGetMyAccounts";
import AddAccountModal from "./AddAccountModal";
import { useActiveAccount } from "../../../Hooks/useActiveAccount";
import { useRemoveAccount } from "../../../Hooks/useRemoveAccount";
import { useOutletContext } from "react-router-dom";

const AccountCard = ({ account, isActive, onToggleActive, onRemoveAccount }) => {
  const fullName = [account.fName, account.lName].filter(Boolean).join(" ") || "نامشخص";

  const formatDate = (dateString) => {
    if (!dateString) return "نامشخص";
    return moment(new Date(dateString)).format("jYYYY/jMM/jDD");
  };

  return (
    <div
      className={`flex flex-row-reverse items-center gap-4 rounded-3xl border p-4 transition-colors ${
        isActive
          ? "border-[#3E8D88] bg-[#3E8D88]/5 dark:bg-[#3E8D88]/10"
          : "border-[#F1F1F1] dark:border-gray-700 bg-white dark:bg-[#1A1A1A]"
      }`}
    >
      {account.currentPictureAddress ? (
        <img
          src={account.currentPictureAddress}
          alt={fullName}
          className="w-16 h-16 rounded-2xl object-cover shrink-0"
        />
      ) : (
        <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[#3E8D88] to-[#5BAFAA] flex items-center justify-center shrink-0">
          <User size={24} className="text-white" />
        </div>
      )}

      <div className="flex-1 min-w-0 text-right">
        <div className="flex items-center justify-end gap-2">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
            {fullName}
          </h3>
          {isActive && (
            <span className="flex items-center gap-1 text-xs text-[#3E8D88] font-medium">
              <CheckCircle2 size={14} />
              فعال
            </span>
          )}
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          تاریخ ثبت: {formatDate(account.insertDate)}
        </p>
      </div>

      <button
        onClick={() => onToggleActive(account)}
        title={isActive ? "غیرفعال کردن" : "فعال کردن"}
        className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
          isActive
            ? "border-[#3E8D88] text-[#3E8D88] hover:bg-[#3E8D88] hover:text-white"
            : "border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:border-[#3E8D88] hover:text-[#3E8D88]"
        }`}
      >
        <Power size={16} />
      </button>
      <button
        onClick={() => onRemoveAccount(account)}
        title="حذف حساب"
        className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full border transition-colors border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:border-[#3E8D88] hover:text-[#3E8D88]"
      >
        <Trash size={16} />
      </button>
    </div>
  );
};

export const MyAccounts = () => {
  
  const { setPageTitle } = useOutletContext();

  useEffect(() => {
    setPageTitle("اکانت های من");
  }, [setPageTitle]);
  const { data } = useGetMyAccounts();
  console.log("data",data);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
const jwt=localStorage.getItem("jwt");
console.log("jwt",jwt);
  const accounts = data?.accounts ?? [];
  const activeId = data?.activeId;

  const handleAdd = () => {
    setIsAddModalOpen(true);
  };

  const { mutate:setActivAccount, loading, error } = useActiveAccount();


  const handleToggleActive = (account) => {
       setActivAccount(account.id);

  };
  const { mutate:removeAccount, loading:removeAccountLoading, error:removeAccountError } = useRemoveAccount();
  const handleRemoveAccount = (account) => {
    removeAccount(account.id);
    toast.success("حساب با موفقیت حذف شد");
};

  return (
    <div dir="rtl" className="min-h-screen">
      <div className="mx-auto px-4">
        <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl border border-[#F1F1F1] dark:border-gray-700 shadow-sm p-6">

          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handleAdd}
              className="bg-[#B620FF] hover:bg-[#9B0EE1] text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-medium transition-colors"
            >
              <Plus size={18} />
              ایجاد حساب جدید
            </button>

            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              حساب‌های من
            </h2>
          </div>

          {accounts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {accounts.map((account) => (
                <AccountCard
                  key={account.id}
                  account={account}
                  isActive={account.id === activeId}
                  onToggleActive={handleToggleActive}
                  onRemoveAccount={handleRemoveAccount}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              هیچ حسابی یافت نشد
            </div>
          )}

        </div>
      </div>

      <AddAccountModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        
      />
    </div>
  );
};

export default MyAccounts;