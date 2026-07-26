import React, { useEffect, useRef, useState } from "react";

/**
 * دراپ‌داون سفارشی به‌جای <select> نیتیو مرورگر.
 * چون popup این کامپوننت توسط خود CSS/React رندر میشه (نه سیستم‌عامل)،
 * همیشه داخل عرض واقعی صفحه می‌مونه و در موبایل بیرون نمی‌زنه.
 *
 * props:
 * - options: [{ value, label }]
 * - value: مقدار انتخاب‌شده
 * - onChange: (value) => void
 * - placeholder: متن حالت خالی
 */
export default function CustomSelect({ options, value, onChange, placeholder = "انتخاب کنید" }) {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    const selected = options.find((opt) => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (optValue) => {
        onChange(optValue);
        setOpen(false);
    };

    return (
        <div ref={wrapperRef} className="position-relative w-100">
            <button
                type="button"
                className="form-select d-flex justify-content-between align-items-center text-start"
                onClick={() => setOpen((prev) => !prev)}
                style={{ cursor: "pointer" }}
            >
                <span className={selected ? "" : "text-muted"}>
                    {selected ? selected.label : placeholder}
                </span>
            </button>

            {open && (
                <div
                    className="position-absolute w-100 bg-white border rounded-2 shadow-sm mt-1"
                    style={{
                        zIndex: 1050,
                        maxHeight: "260px",
                        overflowY: "auto",
                        top: "100%",
                        insetInlineStart: 0,
                    }}
                >
                    {options.map((opt) => (
                        <div
                            key={opt.value || "empty"}
                            onClick={() => handleSelect(opt.value)}
                            className={`px-3 py-2 small ${opt.value === value ? "bg-primary text-white" : ""
                                }`}
                            style={{
                                cursor: "pointer",
                                wordBreak: "break-word",
                            }}
                            onMouseEnter={(e) => {
                                if (opt.value !== value) {
                                    e.currentTarget.style.backgroundColor = "#f1f3f5";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (opt.value !== value) {
                                    e.currentTarget.style.backgroundColor = "";
                                }
                            }}
                        >
                            {opt.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}