import React, { useEffect, useState } from 'react'
import { useGetStudentHomeworkList } from '../../../Hooks/useGetStudentHomeworkList';
import {
    BookOpen,
    Users,
    Calendar,
    Send,
    X,
    UploadCloud,
    CheckCircle,
    Loader2,
    FileText,
    Trash2,
    Code2,
    FolderUp,
} from 'lucide-react';

import { useAddExerciseFile } from '../../../Hooks/useAddExerciseFile';
import { useAddCourseUserHomeWork } from '../../../Hooks/useAddCourseUserHomeWork';
import { useOutletContext } from 'react-router-dom';
import CodeEditor from '../Editor';

const CODE_LANGUAGES = [
    { value: 'javascript', label: 'JavaScript', ext: 'js' },
    { value: 'typescript', label: 'TypeScript', ext: 'ts' },
    { value: 'python', label: 'Python', ext: 'py' },
    { value: 'java', label: 'Java', ext: 'java' },
    { value: 'csharp', label: 'C#', ext: 'cs' },
    { value: 'cpp', label: 'C++', ext: 'cpp' },
    { value: 'html', label: 'HTML', ext: 'html' },
    { value: 'css', label: 'CSS', ext: 'css' },
    { value: 'json', label: 'JSON', ext: 'json' },
];

const getStarterCode = (langValue) => {
    const lang = CODE_LANGUAGES.find((l) => l.value === langValue);
    if (lang?.value === 'python') return '# کد خود را اینجا بنویسید\n';
    if (lang?.value === 'html') return '<!-- کد خود را اینجا بنویسید -->\n';
    if (lang?.value === 'css') return '/* کد خود را اینجا بنویسید */\n';
    return '// کد خود را اینجا بنویسید\n';
};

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

    // --- حالت ارسال: آپلود فایل یا نوشتن کد در ادیتور ---
    const [submitMode, setSubmitMode] = useState('file'); // 'file' | 'code'
    const [codeLanguage, setCodeLanguage] = useState('javascript');
    const [codeContent, setCodeContent] = useState(getStarterCode('javascript'));

    const { setPageTitle } = useOutletContext();

    useEffect(() => {
        setPageTitle("تکالیف من");
    }, [setPageTitle]);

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
        setSubmitMode('file');
        setCodeLanguage('javascript');
        setCodeContent(getStarterCode('javascript'));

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

    // زبان ادیتور را عوض می‌کند.
    // اگر کاربر هنوز چیزی ننوشته (فقط کد استارتر قبلیه)، استارتر زبان جدید جایگزین می‌شه.
    // در غیر این صورت کد نوشته‌شدهٔ کاربر دست‌نخورده می‌مونه.
    const handleLanguageChange = (value) => {
        setCodeContent((prev) => {
            const isUntouched = CODE_LANGUAGES.some((l) => prev === getStarterCode(l.value));
            return isUntouched ? getStarterCode(value) : prev;
        });
        setCodeLanguage(value);
    };

    const handleEditorChange = (value) => {
        setCodeContent(value ?? "");
    };

    const handleAddCodeAsFile = () => {
        if (!codeContent.trim()) {
            return;
        }

        const lang = CODE_LANGUAGES.find(
            x => x.value === codeLanguage
        );

        const file = new File(
            [codeContent],
            `solution-${Date.now()}.${lang.ext}`,
            {
                type: "text/plain"
            }
        );

        setSelectedFiles(prev => [
            ...prev,
            file
        ]);

        setSubmitMode("file");
    };

    const handleUpload = async () => {
        if (selectedFiles.length === 0) {
            setUploadError("لطفاً حداقل یک فایل انتخاب کنید یا کد خود را اضافه کنید");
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
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-6">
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
                        className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto"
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

                        {/* --- مرحله ۲: آپلود فایل یا نوشتن کد --- */}
                        {step === 2 && (
                            <div>
                                <div className="flex items-center gap-2 bg-green-50 text-green-700 text-sm px-3 py-2 rounded-xl mb-4">
                                    <CheckCircle size={16} />
                                    تکلیف شما تایید شد، نسبت به ارسال آن اقدام کنید
                                </div>

                                {!uploadSuccess ? (
                                    <>
                                        {/* تب انتخاب حالت ارسال */}
                                        <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
                                            <button
                                                onClick={() => setSubmitMode('file')}
                                                className={`flex-1 inline-flex items-center justify-center gap-1.5 text-sm font-medium py-2 rounded-lg transition-colors ${submitMode === 'file'
                                                    ? 'bg-white text-indigo-700 shadow-sm'
                                                    : 'text-gray-500 hover:text-gray-700'
                                                    }`}
                                            >
                                                <FolderUp size={15} />
                                                آپلود فایل
                                            </button>
                                            <button
                                                onClick={() => setSubmitMode('code')}
                                                className={`flex-1 inline-flex items-center justify-center gap-1.5 text-sm font-medium py-2 rounded-lg transition-colors ${submitMode === 'code'
                                                    ? 'bg-white text-indigo-700 shadow-sm'
                                                    : 'text-gray-500 hover:text-gray-700'
                                                    }`}
                                            >
                                                <Code2 size={15} />
                                                نوشتن کد
                                            </button>
                                        </div>

                                        {/* حالت آپلود فایل */}
                                        {submitMode === 'file' && (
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
                                        )}

                                        {/* حالت نوشتن کد */}
                                        {submitMode === 'code' && (
                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <label className="text-sm text-gray-600">زبان برنامه‌نویسی</label>
                                                    <select
                                                        value={codeLanguage}
                                                        onChange={(e) => handleLanguageChange(e.target.value)}
                                                        className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-indigo-400"
                                                    >
                                                        {CODE_LANGUAGES.map((lang) => (
                                                            <option key={lang.value} value={lang.value}>
                                                                {lang.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                {/* dir="ltr" لازمه چون Monaco داخل کانتینر RTL درست کار نمی‌کنه */}
                                                <div
                                                    dir="ltr"
                                                    className="border border-gray-200 rounded-xl overflow-hidden"
                                                    style={{
                                                        height: "400px",
                                                        width: "100%",
                                                        position: "relative",
                                                        zIndex: 10,
                                                    }}
                                                >
                                                    <CodeEditor
                                                        language={codeLanguage}
                                                        value={codeContent}
                                                        onChange={handleEditorChange}
                                                    />
                                                </div>

                                                <button
                                                    onClick={handleAddCodeAsFile}
                                                    disabled={!codeContent.trim()}
                                                    className="w-full mt-3 inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-300 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
                                                >
                                                    <Code2 size={16} />
                                                    افزودن کد به فایل‌های ارسالی
                                                </button>
                                            </div>
                                        )}

                                        {selectedFiles.length > 0 && (
                                            <div className="mt-3 flex flex-col gap-2 max-h-40 overflow-y-auto">
                                                {selectedFiles.map((file, index) => (
                                                    <div
                                                        key={`${file.name}-${index}`}
                                                        className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2"
                                                    >
                                                        <div className="flex items-center gap-2 min-w-0">
                                                            {file.name.startsWith('solution-') ? (
                                                                <Code2 size={16} className="text-emerald-500 flex-shrink-0" />
                                                            ) : (
                                                                <FileText size={16} className="text-indigo-500 flex-shrink-0" />
                                                            )}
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
                                                    در حال ارسال ({uploadedCount}/{selectedFiles.length})...
                                                </>
                                            ) : (
                                                <>
                                                    <UploadCloud size={16} />
                                                    ارسال {selectedFiles.length > 0 ? `(${selectedFiles.length} فایل)` : ""}
                                                </>
                                            )}
                                        </button>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-6 text-green-600">
                                        <CheckCircle size={40} className="mb-2" />
                                        <p className="text-sm font-medium">
                                            {uploadedCount} فایل با موفقیت ارسال شد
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

export default HomeWorks;