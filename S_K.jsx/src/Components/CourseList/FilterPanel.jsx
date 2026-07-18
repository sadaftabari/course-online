import React, { useEffect, useRef, useState } from "react";
import {
    ChevronDown,
    GraduationCap,
    Layers2,
    LayoutGrid,
} from "lucide-react";
import RangeSlider from "react-range-slider-input";

const TooltipText = ({ text, fullList, showTooltip }) => {
    const [hover, setHover] = useState(false);

    return (
        <span
            className="relative text-sm text-right text-gray-700 dark:text-gray-200 truncate"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            title={showTooltip ? fullList : undefined}
        >
            {text}

            {showTooltip && hover && (
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-full right-0 mb-2 z-[60] w-max max-w-64 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg whitespace-normal text-right"
                >
                    {fullList}
                    <div className="absolute top-full right-3 w-2 h-2 bg-gray-900 rotate-45 -mt-1" />
                </div>
            )}
        </span>
    );
};

const FilterPanel = ({
    sortBy,
    handelSorting,
    sorts,

    openFilter,
    setOpenFilter,

    selectedCategories,
    setSelectedCategories,
    CourseCat,

    selectedLevels,
    setSelectedLevels,
    CourseLevels,

    selectedTeachers,
    setSelectedTeachers,
    CourseTeachers,

    price,
    setPrice,

    setSelectedLevelsAll,
    setSelectedTeachersAll,
    setSelectedCategoriesAll,
}) => {
const dropdownRef = useRef();

useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target)
    ) {
      setOpenFilter(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () =>
    document.removeEventListener(
      "mousedown",
      handleClickOutside
    );
}, [setOpenFilter]);

    return (
        <div className="flex flex-col justify-center gap-6 rounded-2xl md:p-4 shadow-[0px_0px_20px_0px_#48076814] bg-white dark:bg-gray-800">

            {/* Header */}
            <div className="flex justify-between pt-1 px-1 pb-3 border-b border-gray-200 dark:border-gray-600">
                <p
                    onClick={() => {
                        setSelectedLevelsAll([]);
                        setSelectedTeachersAll([]);
                        setSelectedCategoriesAll([]);
                        setPrice([0, 1000000000]);
                    }}
                    className="text-gray-600 dark:text-gray-400 text-[12px] cursor-pointer"
                >
                    حذف همه فیلتر
                </p>

                <p className="text-[#9B0EE1] text-[14px] font-medium">فیلتر ها</p>
            </div>

            {/* Sort */}
            <div className="flex flex-col gap-2 text-right">
               <div  className="relative md:hidden w-full">
  <button
    onClick={() =>
      setOpenFilter(
        openFilter === "sort" ? null : "sort"
      )
    }
    className="w-full h-10 px-3 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-lg flex items-center justify-between"
  >
    <span>
      {sortBy !== ""
        ? sorts[sortBy]?.title
        : "مرتب سازی بر اساس"}
    </span>

    <ChevronDown
      size={16}
      className={`transition-transform ${
        openFilter === "sort"
          ? "rotate-180"
          : ""
      }`}
    />
  </button>

  {openFilter === "sort" && (
    <div className="absolute top-full mt-2 right-0 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-50 overflow-hidden">
      {sorts.map((sort, i) => (
        <button
          key={i}
          onClick={() => {
            handelSorting(i);
            setOpenFilter(null);
          }}
          className={`w-full text-right px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition ${
            sortBy == i
              ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600"
              : "text-gray-700 dark:text-gray-200"
          }`}
        >
          {sort.title}
        </button>
      ))}
    </div>
  )}
</div>
                {/* Category */}
                <div  className="  w-full flex flex-col gap-2 text-[#3C8B85] dark:text-[#4FD1C5]">
                    <p>دسته بندی</p>

                    <div
                    
                        onClick={() =>
                            setOpenFilter(openFilter === "category" ? null : "category")
                        }
                        className="relative w-full pr-12 pl-10 bg-gray-50 dark:bg-gray-900 h-12 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-end cursor-pointer relative"
                    >
                        <LayoutGrid
                            color="gray"
                            className="absolute right-3 top-1/2 -translate-y-1/2"
                        />

                        <TooltipText
                            showTooltip={selectedCategories.length > 2}
                            fullList={selectedCategories.map((i) => i.techName).join(" ، ")}
                            text={
                                selectedCategories.length > 0
                                    ? selectedCategories.length > 2
                                        ? `دسته بندی : ${selectedCategories
                                            .slice(0, 2)
                                            .map((i) => i.techName)
                                            .join(" ، ")} ...`
                                        : `دسته بندی : ${selectedCategories
                                            .map((i) => i.techName)
                                            .join(" ، ")}`
                                    : "دسته بندی"
                            }
                        />

                        <ChevronDown
                            color="gray"
                            className={`absolute left-3 top-1/2 -translate-y-1/2 transition ${openFilter === "category" ? "rotate-180" : ""
                                }`}
                        />
                        {openFilter === "category" && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute left-2 -bottom-100  z-50 mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-4 flex flex-col gap-3"
                            >
                                {CourseCat.map((cat) => (
                                    <label
                                        key={cat.id}
                                        className="flex flex-row-reverse items-center justify-between cursor-pointer text-gray-800 dark:text-gray-200"
                                    >
                                        <span>{cat.techName}</span>
                                        <input
                                            type="checkbox"
                                            checked={selectedCategories.some((i) => i.id === cat.id)}
                                            onChange={(e) => {
                                                if (e.target.checked)
                                                    setSelectedCategories([...selectedCategories, cat]);
                                                else
                                                    setSelectedCategories(
                                                        selectedCategories.filter((i) => i.id !== cat.id)
                                                    );
                                            }}
                                        />
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>


                </div>

                {/* Level */}
                <div  className="relative w-full flex flex-col gap-2 text-[#3C8B85] dark:text-[#4FD1C5]">
                    <p>سطح</p>

                    <div
                    
                        onClick={() => setOpenFilter(openFilter === "level" ? null : "level")}
                        className="w-full pr-12 pl-10 bg-gray-50 dark:bg-gray-900 h-12 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-end cursor-pointer relative"
                    >
                        <Layers2
                            color="gray"
                            className="absolute right-3 top-1/2 -translate-y-1/2"
                        />

                        <TooltipText
                            showTooltip={selectedLevels.length > 2}
                            fullList={selectedLevels.map((i) => i.levelName).join(" ، ")}
                            text={
                                selectedLevels.length > 0
                                    ? selectedLevels.length > 2
                                        ? `سطح : ${selectedLevels
                                            .slice(0, 2)
                                            .map((i) => i.levelName)
                                            .join(" ، ")} ...`
                                        : `سطح : ${selectedLevels
                                            .map((i) => i.levelName)
                                            .join(" ، ")}`
                                    : "سطح"
                            }
                        />

                        <ChevronDown
                            color="gray"
                            className={`absolute left-3 top-1/2 -translate-y-1/2 transition ${openFilter === "level" ? "rotate-180" : ""
                                }`}
                        />
                        {openFilter === "level" && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute left-2 -bottom-65 z-50 mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-4 flex flex-col gap-3"
                            >
                                {CourseLevels.map((level) => (
                                    <label
                                        key={level.id}
                                        className="flex flex-row-reverse items-center justify-between cursor-pointer text-gray-800 dark:text-gray-200"
                                    >
                                        <span>{level.levelName}</span>
                                        <input
                                            type="checkbox"
                                            checked={selectedLevels.some((i) => i.id === level.id)}
                                            onChange={(e) => {
                                                if (e.target.checked)
                                                    setSelectedLevels([...selectedLevels, level]);
                                                else
                                                    setSelectedLevels(
                                                        selectedLevels.filter((i) => i.id !== level.id)
                                                    );
                                            }}
                                        />
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>


                </div>

                {/* Teachers */}
                <div className="relative w-full flex flex-col gap-2 text-[#3C8B85] dark:text-[#4FD1C5]">
                    <p>اساتید</p>

                    <div
                   
                        onClick={() =>
                            setOpenFilter(openFilter === "teacher" ? null : "teacher")
                        }
                        className="w-full pr-12 pl-10 bg-gray-50 dark:bg-gray-900 h-12 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-end cursor-pointer relative"
                    >
                        <GraduationCap
                            color="gray"
                            className="absolute right-3 top-1/2 -translate-y-1/2"
                        />

                        <TooltipText
                            showTooltip={selectedTeachers.length > 2}
                            fullList={selectedTeachers.map((i) => i.fullName).join(" ، ")}
                            text={
                                selectedTeachers.length > 0
                                    ? selectedTeachers.length > 2
                                        ? `اساتید : ${selectedTeachers
                                            .slice(0, 2)
                                            .map((i) => i.fullName)
                                            .join(" ، ")} ...`
                                        : `اساتید : ${selectedTeachers
                                            .map((i) => i.fullName)
                                            .join(" ، ")}`
                                    : "اساتید"
                            }
                        />

                        <ChevronDown
                            color="gray"
                            className={`absolute left-3 top-1/2 -translate-y-1/2 transition ${openFilter === "teacher" ? "rotate-180" : ""
                                }`}
                        />

                        {openFilter === "teacher" && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute left-2 -bottom-70 z-50 mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-4 flex flex-col gap-3"
                            >
                                {CourseTeachers.map((teacher) => (
                                    <label
                                        key={teacher.teacherId}
                                        className="flex flex-row-reverse items-center justify-between cursor-pointer text-gray-800 dark:text-gray-200"
                                    >
                                        <span>{teacher.fullName}</span>
                                        <input
                                            type="checkbox"
                                            checked={selectedTeachers.some((i) => i.teacherId === teacher.teacherId)}
                                            onChange={(e) => {
                                                if (e.target.checked)
                                                    setSelectedTeachers([...selectedTeachers, teacher]);
                                                else
                                                    setSelectedTeachers(
                                                        selectedTeachers.filter((i) => i.teacherId !== teacher.teacherId)
                                                    );
                                            }}
                                        />
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>


                </div>

                {/* Price */}
                <div className="flex flex-col gap-5 items-end px-0 text-gray-700 dark:text-gray-200">
                    <p>قیمت</p>

                    <RangeSlider
                        min={0}
                        max={1000000000}
                        step={500000}
                        value={price}
                        onInput={setPrice}
                    />

                    <div className="flex flex-row-reverse w-full justify-between gap-5">
                       

                        <div className="flex items-center justify-center gap-1 w-full flex-row-reverse bg-gray-100 dark:bg-gray-700 h-21 border border-gray-200 dark:border-gray-600 rounded-lg">
                            <p>:تا</p>
                            <span>{price[1].toLocaleString()}</span>
                        </div>
                         <div className="flex items-center justify-center gap-1 w-full flex-row-reverse bg-gray-100 dark:bg-gray-700 h-21 border border-gray-200 dark:border-gray-600 rounded-lg">
                            <p>:از</p>
                            <span>{price[0].toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(FilterPanel);