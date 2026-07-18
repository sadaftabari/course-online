import React, { useMemo } from "react";
import { Badge, Spinner } from "reactstrap";
import { Calendar, Clock } from "react-feather";
import { useStudentSchedules } from "../../../../../utility/hooks/useStudentSchedules";

const formatPersianDate = dateString => {
  const date = new Date(dateString);
  const weekday = date.toLocaleDateString("fa-IR", { weekday: "long" });
  const fullDate = date.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return { weekday, fullDate };
};

const getSessionStatus = (schedule) => {
  const now = new Date();
  const sessionDate = new Date(schedule.startDate);

  if (schedule.AP) {
    console.log("ap",schedule.id);
    
    return { label: "برگزار شده", color: "success" };
  }

  if (sessionDate < now) {
    return { label: "انجام شده", color: "danger" };
  }

  return { label: "برنامه‌ریزی شده", color: "info" };
};

const groupByMonth = schedules => {
  const groups = {};

  schedules.forEach(s => {
    const date = new Date(s.startDate);
    const monthKey = date.toLocaleDateString("fa-IR", { year: "numeric", month: "long" });

    if (!groups[monthKey]) {
      groups[monthKey] = [];
    }
    groups[monthKey].push(s);
  });

  return groups;
};

export const UserSchedual = ({ userId }) => {
  const { data: schedules, isLoading } = useStudentSchedules({
    studentId: userId
  });
console.log("schedules",schedules);

  const groupedSchedules = useMemo(() => {
    if (!schedules || schedules.length === 0) return {};

    const sorted = [...schedules].sort(
      (a, b) => new Date(a.startDate) - new Date(b.startDate)
    );

    return groupByMonth(sorted);
  }, [schedules]);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Spinner color="primary" />
      </div>
    );
  }

  if (!schedules || schedules.length === 0) {
    return (
      <div className="text-center text-muted py-5">
        <Calendar size={40} className="mb-2 opacity-50" />
        <div>هنوز هیچ جلسه‌ای برای این دانشجو ثبت نشده است</div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-4">
      {Object.entries(groupedSchedules).map(([month, monthSchedules]) => (
        <div key={month}>
          <h6 className="text-muted mb-3 border-bottom pb-2">{month}</h6>

          <div className="d-flex flex-column gap-3">
            {monthSchedules.map(s => {
              const { weekday, fullDate } = formatPersianDate(s.startDate);
              const status = getSessionStatus(s);

              return (
                <div
                  key={s.id}
                  className="border rounded p-3 d-flex justify-content-between align-items-center shadow-sm"
                  style={{
                    transition: "box-shadow 0.2s, transform 0.2s",
                    cursor: "default"
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "";
                    e.currentTarget.style.transform = "";
                  }}
                >
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="d-flex flex-column align-items-center justify-content-center rounded"
                      style={{
                        minWidth: "56px",
                        height: "56px",
                        backgroundColor: "rgba(115, 103, 240, 0.08)",
                        color: "#7367f0"
                      }}
                    >
                      <Calendar size={20} />
                    </div>

                    <div>
                      <h6 className="mb-1">{weekday}</h6>

                      <div className="text-muted small d-flex align-items-center gap-1">
                        <Calendar size={14} />
                        {fullDate}
                      </div>

                      <div className="text-muted small d-flex align-items-center gap-1 mt-1">
                        <Clock size={14} />
                        {s.startTime} - {s.endTime}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div>
                    <Badge color={status.color} pill className="px-3 py-2">
                      {status.label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};