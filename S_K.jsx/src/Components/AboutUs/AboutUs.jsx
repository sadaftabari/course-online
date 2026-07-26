import React from "react";
const PURPLE = "#9B0EE1";
const TEAL = "#3C8B85";
const LAVENDER = "#C9A6F5";

const HISTORY = [
  {
    tag: "v1.0",
    title: "شروع کار",
    desc: "آکادمی دکتر کد با ۳ دورهٔ آنلاین جاوااسکریپت و پایتون کارش رو شروع کرد.",
    color: TEAL,
  },
  {
    tag: "v1.5",
    title: "افتتاح شعبهٔ حضوری",
    desc: "اولین کلاس حضوری آکادمی در ساری، مازندران راه‌اندازی شد.",
    color: PURPLE,
  },
  {
    tag: "v2.0",
    title: "عبور از مرز ۵۰۰۰ دانشجو",
    desc: "با اضافه شدن مسیرهای فرانت‌اند، بک‌اند و علم داده، جامعهٔ دانشجویی آکادمی بزرگ‌تر شد.",
    color: TEAL,
  },
  {
    tag: "v2.5",
    title: "امروز",
    desc: "راه‌اندازی «دستیار هوشمند دکتر کد» برای پاسخ به سوالات دانشجویان، هر ساعت از شبانه‌روز.",
    color: PURPLE,
  },
];

const STATS = [
  { label: "دانشجوی فعال", value: "+۸۵۰۰", accent: PURPLE },
  { label: "دورهٔ آموزشی", value: "+۶۰", accent: TEAL },
  { label: "شعبهٔ حضوری", value: "۳", accent: PURPLE },
  { label: "نرخ استخدام", value: "٪۷۸", accent: TEAL },
];

const TEAM = [
  { name: "علی رضایی", role: "مدرس ارشد فرانت‌اند", initials: "ع.ر" },
  { name: "سارا محمدی", role: "مدرس بک‌اند و پایتون", initials: "س.م" },
  { name: "امیر حسینی", role: "مدرس علم داده", initials: "ا.ح" },
  { name: "نگار کریمی", role: "مسئول پشتیبانی دانشجویان", initials: "ن.ک" },
];

export const AboutUs = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full"
     
    >

      <div className="flex">
        {/* ===== سایدبار درخت فایل (فقط دسکتاپ) ===== */}
   

        {/* ===== محتوای اصلی ===== */}
        <main className="flex-1 min-w-0">
          {/* HERO */}
          <section id="hero" className="px-4  pt-14 pb-16  mx-auto scroll-mt-24">
            <div
              className="inline-block text-xs mb-4 px-3 py-1 rounded-full"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: TEAL,
                backgroundColor: "rgba(60, 139, 133, 0.14)",
                border: "1px solid rgba(60, 139, 133, 0.3)",
              }}
            >
              // درباره ما
            </div>

            <h1
              className="text-3xl md:text-5xl font-extrabold leading-relaxed md:leading-relaxed"
            
            >
              ما کدنویس‌های <span style={{ color: PURPLE }}>آینده</span> رو
              می‌سازیم
            </h1>

            <p className="mt-5 text-base md:text-lg leading-loose max-w-2xl" style={{ color: "#B8B4CC" }}>
              آکادمی دکتر کد از سال ۱۳۹۸ در ساری، به‌صورت آنلاین و حضوری،
              برنامه‌نویسی رو از صفر تا استخدام آموزش می‌ده. تا امروز بیش از
              ۸۵۰۰ نفر مسیرشون رو با ما شروع کردن.
            </p>

            <div
              className="mt-8 rounded-xl border p-5 max-w-md"
              style={{ backgroundColor: "#12101F", borderColor: "#231540" }}
            >
              <p style={{ fontFamily: "'JetBrains Mono', monospace", color: TEAL, fontSize: "0.85rem" }}>
                &gt; student.learn(<span style={{ color: PURPLE }}>"javascript"</span>)
              </p>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", color: "#8A85A6", fontSize: "0.85rem" }}>
                ✓ سطح: مبتدی → حرفه‌ای
                <span className="inline-block w-2 h-4 align-middle mr-1 animate-pulse" style={{ backgroundColor: TEAL }} />
              </p>
            </div>
          </section>

          {/* STORY / تاریخچه به‌سبک نسخه‌های گیت */}
          <section id="story" className="px-4 md:px-10 py-16  mx-auto scroll-mt-24">
            <SectionHeader label="// داستان ما" title="از یک ایدهٔ ساده تا یک آکادمی" />

            <div className="relative mr-3 md:mr-6">
              <div className="absolute top-0 bottom-0 right-[7px] w-px" style={{ backgroundColor: "#231540" }} />

              <div className="flex flex-col gap-8">
                {HISTORY.map((item, i) => (
                  <div key={i} className="relative pr-8">
                    <span
                      className="absolute right-0 top-1.5 w-4 h-4 rounded-full border-2"
                      style={{ backgroundColor: "#0B0F19", borderColor: item.color }}
                    />
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: item.color,
                        backgroundColor: `${item.color}1A`,
                      }}
                    >
                      {item.tag}
                    </span>
                    <h3 className="mt-2 font-bold text-lg" style={{ color: "#E8ECF4" }}>
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed max-w-xl" style={{ color: "#8A85A6" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* STATS */}
          <section id="stats" className="px-4 md:px-10 py-16  mx-auto scroll-mt-24">
            <SectionHeader label="// در یک نگاه" title="آکادمی دکتر کد در اعداد" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {STATS.map((s, i) => (
                <div
                  key={i}
                  className="rounded-xl border p-5 text-center"
                  style={{ backgroundColor: "#12101F", borderColor: "#231540" }}
                >
                  <div className="text-2xl md:text-3xl font-extrabold" style={{ color: s.accent }}>
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs" style={{ color: "#8A85A6" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="approach" className="px-4 md:px-10 py-16  mx-auto scroll-mt-24">
            <SectionHeader label="// روش آموزش" title="هم آنلاین، هم حضوری" />

            <div className="grid md:grid-cols-2 gap-5">
              <FileCard
                filename="online"
                accent={TEAL}
                items={[
                  "ویدیوهای باکیفیت، قابل مشاهده در هر زمان",
                  "پشتیبانی دانشجویی شبانه‌روزی",
                  "دسترسی مادام‌العمر به محتوای دوره",
                  "پروژهٔ عملی در پایان هر دوره",
                ]}
              />
              <FileCard
                filename="onsite"
                accent={PURPLE}
                items={[
                  "کلاس‌های حضوری در ساری، مازندران",
                  "آموزش پروژه‌محور در کنار مدرس",
                  "شبکه‌سازی با هم‌دوره‌ای‌ها",
                  "کارگاه‌های آماده‌سازی برای مصاحبهٔ شغلی",
                ]}
              />
            </div>
          </section>

       

          <p className="text-center text-xs mt-6 mb-16" style={{ color: "#4A5468" }}>
            © آکادمی دکتر کد — ساری، مازندران
          </p>
        </main>
      </div>
    </div>
  );
};

const SectionHeader = ({ label, title }) => (
  <div className="mb-8">
    <div
      className="inline-block text-xs mb-3 px-3 py-1 rounded-full"
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        color: TEAL,
        backgroundColor: "rgba(60, 139, 133, 0.14)",
        border: "1px solid rgba(60, 139, 133, 0.3)",
      }}
    >
      {label}
    </div>
    <h2 className="text-xl md:text-2xl font-extrabold" style={{ color: "#E8ECF4" }}>
      {title}
    </h2>
  </div>
);

const FileCard = ({ filename, accent, items }) => (
  <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: "#12101F", borderColor: "#231540" }}>
    <div
      className="px-4 py-2.5 text-xs border-b"
      style={{ fontFamily: "'JetBrains Mono', monospace", color: accent, borderColor: "#231540" }}
    >
      {filename}
    </div>
    <ul className="p-5 flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#B8B4CC" }}>
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default AboutUs;