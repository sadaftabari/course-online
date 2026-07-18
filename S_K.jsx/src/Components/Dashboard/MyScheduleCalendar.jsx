// src/views/schedule/MyScheduleCalendar.jsx
import { useState, useRef, useMemo, useCallback } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import faLocale from "@fullcalendar/core/locales/fa";
import moment from "moment-jalaali";
import { Menu, ChevronRight, ChevronLeft, Calendar as CalendarIcon } from "lucide-react";
import { useMySchedule } from "../../Hooks/useMySchedule";

moment.loadPersian({ usePersianDigits: false, dialect: "persian-modern" });

// ** رنگ‌بندی بر اساس وضعیت AP (چون داده فعلاً فیلد دسته‌بندی جدا نداره)
const getEventColor = (schedule) => {
  return schedule.AP
    ? { bg: "rgba(40, 199, 111, 0.12)", text: "#28c76f", border: "#28c76f" } // برگزار شده - سبز
    : { bg: "rgba(115, 103, 240, 0.12)", text: "#7367f0", border: "#7367f0" }; // برنامه‌ریزی شده - بنفش
};

// ** تبدیل داده خام schedule به فرمت رویداد FullCalendar
const mapScheduleToEvent = (schedule) => {
  const { id, startDate, endTime, AP, courseGroupId } = schedule;
  const start = new Date(startDate);

  let end = null;
  if (endTime && /^\d{1,2}:\d{2}$/.test(endTime)) {
    const [hours, minutes] = endTime.split(":").map(Number);
    end = new Date(start);
    if (hours < 24) {
      end.setHours(hours, minutes, 0, 0);
      if (end <= start) {
        end.setDate(end.getDate() + 1);
      }
    } else {
      end = new Date(start.getTime() + 60 * 60 * 1000);
    }
  } else {
    end = new Date(start.getTime() + 60 * 60 * 1000);
  }

  const colors = getEventColor(schedule);

  return {
    id,
    title: `کلاس ${courseGroupId?.slice(0, 6) || ""}`,
    start,
    end,
    allDay: false,
    backgroundColor: colors.bg,
    borderColor: colors.border,
    textColor: colors.text,
    extendedProps: {
      raw: schedule,
    },
  };
};

// ** نام ماه‌های شمسی برای هدر سفارشی
const jalaliMonths = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

const MyScheduleCalendar = () => {
  const calendarRef = useRef(null);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false);
  const [currentTitle, setCurrentTitle] = useState("");

  const { data: rawSchedules, isLoading, isError } = useMySchedule();
  

  const events = useMemo(() => {
    if (!rawSchedules || !Array.isArray(rawSchedules)) return [];
    return rawSchedules.map(mapScheduleToEvent);
  }, [rawSchedules]);

  // ** آپدیت عنوان شمسی هر بار که بازه‌ی نمایشی تقویم تغییر می‌کنه
  const handleDatesSet = useCallback((arg) => {
    const viewStart = moment(arg.view.currentStart);
    const viewEnd = moment(arg.view.currentEnd).subtract(1, "day");

    if (arg.view.type === "dayGridMonth") {
      const jMonth = viewStart.jMonth();
      const jYear = viewStart.jYear();
      setCurrentTitle(`${jalaliMonths[jMonth]} ${jYear}`);
    } else {
      const startStr = `${viewStart.jDate()} ${jalaliMonths[viewStart.jMonth()]}`;
      const endStr = `${viewEnd.jDate()} ${jalaliMonths[viewEnd.jMonth()]} ${viewEnd.jYear()}`;
      setCurrentTitle(
        arg.view.type === "timeGridDay"
          ? `${startStr} ${viewStart.jYear()}`
          : `${startStr} - ${endStr}`
      );
    }
  }, []);

  // ** شماره‌ی روز شمسی داخل هر خونه‌ی تقویم
  const renderDayCellContent = (arg) => {
    const jDay = moment(arg.date).jDate();
    return <span>{jDay}</span>;
  };

  const goPrev = () => calendarRef.current?.getApi().prev();
  const goNext = () => calendarRef.current?.getApi().next();
  const goToday = () => calendarRef.current?.getApi().today();
  const changeView = (viewName) => calendarRef.current?.getApi().changeView(viewName);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#7367f0] rounded-full animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-20">
        خطا در دریافت اطلاعات برنامه کلاسی
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-[0px_0px_20px_0px_#48076814] p-4">
      {/* ** هدر سفارشی شمسی + دکمه‌های ناوبری */}
      <div className="flex justify-between items-center flex-wrap gap-2 mb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 xl:hidden"
            onClick={() => setLeftSidebarOpen(true)}
          >
            <Menu size={18} />
          </button>

          <button
            type="button"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={goNext}
          >
            <ChevronRight size={18} />
          </button>
          <button
            type="button"
            className="px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm"
            onClick={goToday}
          >
            امروز
          </button>
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={goPrev}
          >
            <ChevronLeft size={18} />
          </button>

          <h5 className="mb-0 ms-2 flex items-center gap-1 font-bold dark:text-white">
            <CalendarIcon size={18} />
            {currentTitle}
          </h5>
        </div>

        <div className="flex rounded-lg overflow-hidden border border-[#9B0EE1]">
          <button
            type="button"
            className="px-3 py-1.5 text-sm text-[#9B0EE1] hover:bg-[#9B0EE1] hover:text-white transition-colors"
            onClick={() => changeView("dayGridMonth")}
          >
            ماه
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-sm text-[#9B0EE1] hover:bg-[#9B0EE1] hover:text-white transition-colors border-r border-l border-[#9B0EE1]"
            onClick={() => changeView("timeGridWeek")}
          >
            هفته
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-sm text-[#9B0EE1] hover:bg-[#9B0EE1] hover:text-white transition-colors"
            onClick={() => changeView("timeGridDay")}
          >
            روز
          </button>
          <button
            type="button"
            className="px-3 py-1.5 text-sm text-[#9B0EE1] hover:bg-[#9B0EE1] hover:text-white transition-colors border-r border-[#9B0EE1]"
            onClick={() => changeView("listMonth")}
          >
            لیست
          </button>
        </div>
      </div>

      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={false}
        locale={faLocale}
        direction="rtl"
        firstDay={6}
        events={events}
        dayMaxEvents={2}
        editable={false}
        navLinks={true}
        height="auto"
        datesSet={handleDatesSet}
        dayCellContent={renderDayCellContent}
        eventClick={(info) => {
          console.log("event clicked:", info.event.extendedProps.raw);
        }}
      />
    </div>
  );
};

export default MyScheduleCalendar;