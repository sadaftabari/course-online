import React, { useState } from 'react'
import { useGetStudentHomeworkList } from '../../../Hooks/useGetStudentHomeworkList';
import { BookOpen, Users, Calendar, Send, X, UploadCloud, CheckCircle, Loader2, FileText, Trash2 } from 'lucide-react';
import { useAddExerciseFile } from '../../../Hooks/useAddExerciseFile';
import { useAddCourseUserHomeWork } from '../../../Hooks/useAddCourseUserHomeWork';

export const HomeWorks = () => {
    const {
        data: homeworkList,
        isLoading,
        isError,
    } = useGetStudentHomeworkList();

    const { mutateAsync: addHomework } = useAddCourseUserHomeWork();
    const { mutateAsync: uploadExerciseFile } = useAddExerciseFile();

    const [selectedHomework, setSelectedHomework] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [step, setStep] = useState(1);
    const [stepOneLoading, setStepOneLoading] = useState(false);
    const [stepOneError, setStepOneError] = useState(null);
    const [approvedId, setApprovedId] = useState(null);

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState(null);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [uploadedCount, setUploadedCount] = useState(0);

    const openModal = async (hw) => {
        setSelectedHomework(hw);
        setModalOpen(true);
        setStep(1);
        setStepOneError(null);
        setApprovedId(null);
        setSelectedFiles([]);
        setUploadError(null);
        setUploadSuccess(false);
        setUploadedCount(0);

        await handleStepOne(hw);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedHomework(null);
    };

    const handleStepOne = async (hw) => {
        setStepOneLoading(true);
        setStepOneError(null);

        try {
            const res = await addHomework({
                hwid: hw.homeWorkId,
                cstudentId: hw.courseStudentId,
            });

            // ** پاسخ: { id, success, message }
            if (res?.success) {
                setApprovedId(res.id);
                setStep(2);
            } else {
                setStepOneError(res?.message || "خطا در تایید تکلیف");
            }
        } catch (error) {
            setStepOneError(
                error?.response?.data?.message || "خطا در ارتباط با سرور"
            );
        } finally {
            setStepOneLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 0) {
            setSelectedFiles(prev => [...prev, ...files]);
            setUploadError(null);
        }
        e.target.value = "";
    };

    const removeFile = (index) => {
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        if (selectedFiles.length === 0) {
            setUploadError("لطفاً حداقل یک فایل انتخاب کنید");
            return;
        }

        setUploading(true);
        setUploadError(null);
        setUploadedCount(0);

        try {
            for (let i = 0; i < selectedFiles.length; i++) {
                const file = selectedFiles[i];


                await uploadExerciseFile({
                    CouresUserHomeWorkId: approvedId,
                    ExersiceFiles: file,
                });

                setUploadedCount(prev => prev + 1);
            }

            setUploadSuccess(true);
        } catch (error) {
            setUploadError(
                error?.response?.data?.message || "خطا در آپلود یکی از فایل‌ها"
            );
        } finally {
            setUploading(false);
        }
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[300px]">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                    <span className="text-gray-500 text-sm">در حال بارگذاری تکالیف...</span>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-[300px]">
                <div className="text-center">
                    <p className="text-red-500 font-medium">خطا در دریافت لیست تکالیف</p>
                </div>
            </div>
        );
    }

    return (
        <div dir="rtl" className="p-6 max-w-6xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">تکالیف من</h1>
                <p className="text-gray-500 text-sm mt-1">
                    {homeworkList?.length || 0} تکلیف ثبت شده
                </p>
            </div>

            {(!homeworkList || homeworkList.length === 0) ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <BookOpen size={48} className="mb-3" />
                    <p>هنوز تکلیفی برای شما ثبت نشده است</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {homeworkList.map((hw) => (
                        <div
                            key={hw.homeWorkId}
                            className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
                        >
                            <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500" />

                            <div className="p-5">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
                                        <BookOpen size={20} className="text-indigo-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-800 text-base leading-snug truncate">
                                            {hw.hwTitle}
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                                            {hw.hwDescribe}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center flex-wrap gap-2 mb-4">
                                    <span className="inline-flex items-center gap-1 text-xs font-medium bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full">
                                        <Users size={12} />
                                        {hw.groupName}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-600 px-2.5 py-1 rounded-full">
                                        <Calendar size={12} />
                                        {formatDate(hw.homeWorkDate)}
                                    </span>
                                </div>

                                <button
                                    onClick={() => openModal(hw)}
                                    className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
                                >
                                    <Send size={16} />
                                    ارسال تکلیف
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {modalOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={closeModal}
                >
                    <div
                        dir="rtl"
                        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={closeModal}
                            className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <h2 className="text-lg font-bold text-gray-800 mb-1">
                            ارسال تکلیف
                        </h2>
                        <p className="text-sm text-gray-500 mb-5">
                            {selectedHomework?.hwTitle}
                        </p>

                        {/* --- مرحله ۱: در حال تایید تکلیف --- */}
                        {step === 1 && (
                            <div className="flex flex-col items-center justify-center py-8">
                                {stepOneLoading && (
                                    <>
                                        <Loader2 size={32} className="text-indigo-600 animate-spin mb-3" />
                                        <p className="text-gray-500 text-sm">در حال تایید تکلیف...</p>
                                    </>
                                )}

                                {!stepOneLoading && stepOneError && (
                                    <>
                                        <p className="text-red-500 text-sm mb-3 text-center">
                                            {stepOneError}
                                        </p>
                                        <button
                                            onClick={() => handleStepOne(selectedHomework)}
                                            className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition-colors"
                                        >
                                            تلاش مجدد
                                        </button>
                                    </>
                                )}
                            </div>
                        )}

                        {/* --- مرحله ۲: آپلود چند فایل --- */}
                        {step === 2 && (
                            <div>
                                <div className="flex items-center gap-2 bg-green-50 text-green-700 text-sm px-3 py-2 rounded-xl mb-4">
                                    <CheckCircle size={16} />
                                    تکلیف شما تایید شد، نسبت به آپلود فایل اقدام کنید
                                </div>

                                {!uploadSuccess ? (
                                    <>
                                        <label
                                            htmlFor="homework-file"
                                            className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 hover:border-indigo-400 rounded-xl py-6 cursor-pointer transition-colors"
                                        >
                                            <UploadCloud size={26} className="text-gray-400" />
                                            <span className="text-sm text-gray-500">
                                                برای انتخاب فایل (چندتایی) کلیک کنید
                                            </span>
                                            <input
                                                id="homework-file"
                                                type="file"
                                                multiple
                                                className="hidden"
                                                onChange={handleFileChange}
                                                disabled={uploading}
                                            />
                                        </label>

                                        {/* لیست فایل‌های انتخاب‌شده */}
                                        {selectedFiles.length > 0 && (
                                            <div className="mt-3 flex flex-col gap-2 max-h-40 overflow-y-auto">
                                                {selectedFiles.map((file, index) => (
                                                    <div
                                                        key={`${file.name}-${index}`}
                                                        className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2"
                                                    >
                                                        <div className="flex items-center gap-2 min-w-0">
                                                            <FileText size={16} className="text-indigo-500 flex-shrink-0" />
                                                            <span className="text-sm text-gray-700 truncate">
                                                                {file.name}
                                                            </span>
                                                            <span className="text-xs text-gray-400 flex-shrink-0">
                                                                ({formatFileSize(file.size)})
                                                            </span>
                                                        </div>
                                                        {!uploading && (
                                                            <button
                                                                onClick={() => removeFile(index)}
                                                                className="text-gray-400 hover:text-red-500 flex-shrink-0 ms-2"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {uploadError && (
                                            <p className="text-red-500 text-sm mt-2">{uploadError}</p>
                                        )}

                                        <button
                                            onClick={handleUpload}
                                            disabled={uploading || selectedFiles.length === 0}
                                            className="w-full mt-4 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
                                        >
                                            {uploading ? (
                                                <>
                                                    <Loader2 size={16} className="animate-spin" />
                                                    در حال آپلود ({uploadedCount}/{selectedFiles.length})...
                                                </>
                                            ) : (
                                                <>
                                                    <UploadCloud size={16} />
                                                    آپلود {selectedFiles.length > 0 ? `(${selectedFiles.length} فایل)` : "فایل"}
                                                </>
                                            )}
                                        </button>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-6 text-green-600">
                                        <CheckCircle size={40} className="mb-2" />
                                        <p className="text-sm font-medium">
                                            {uploadedCount} فایل با موفقیت آپلود شد
                                        </p>
                                        <button
                                            onClick={closeModal}
                                            className="mt-4 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition-colors"
                                        >
                                            بستن
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};