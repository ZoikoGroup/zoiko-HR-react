import Image from "next/image";

const MENU = [
  { label: "Home", icon: "M3 11l9-8 9 8v10h-6v-6H9v6H3z" },
  { label: "Employees", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0z" },
  { label: "Onboarding", icon: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0zM19 8v6M16 11h6" },
  { label: "Leave", icon: "M3 5h18v16H3zM3 10h18M8 2v5M16 2v5" },
  { label: "Performance", icon: "M4 21v-8M10 21V9M16 21v-6M21 21V4" },
  { label: "Reports", icon: "M5 2h10l5 5v15H5zM9 17v-4M12.5 17v-7M16 17v-3" },
];

const STATS = [
  { value: "1,248", label: "Employees", icon: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0zM16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 3.5 6" },
  { value: "36", label: "On Leave", icon: "M3.5 5h17v16h-17zM3.5 10h17M8 2.5v4M16 2.5v4" },
  { value: "12", label: "Approvals", icon: "M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19zM8 12l3 3 5-6" },
];

const BARS = [28, 45, 72, 36, 52, 66, 92, 60];

/**
 * Decorative product preview beside the hero photo. Everything is sized in
 * container units (cqw) so the card scales as one piece, like an image.
 */
export function HeroDashboardCard() {
  return (
    <div
      aria-hidden
      className="absolute left-[46.5%] top-[11%] z-10 hidden w-[17.5%] [perspective:1200px] xl:block"
    >
      <div className="@container rounded-[1vw] border border-sky-200/50 bg-[#123a68]/70 p-[0.4vw] shadow-2xl shadow-black/50 [transform:rotateY(9deg)]">
        <div className="overflow-hidden rounded-[0.7vw] bg-white text-ink">
          <div className="px-[5cqw] py-[4cqw]">
            <Image src="/zoikohr-logo-svg.svg" alt="" width={140} height={24} className="h-auto w-[30cqw]" />
          </div>
          <div className="flex">
            <ul className="flex w-[35cqw] shrink-0 flex-col gap-[1cqw] bg-[#03143a] p-[2cqw] pb-[5cqw] text-[3.7cqw] font-medium text-white">
              {MENU.map((item, i) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-[2.5cqw] rounded-[1.5cqw] px-[2.5cqw] py-[2.2cqw] ${
                    i === 0 ? "bg-[#004dff]" : ""
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill={i === 0 ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    className="h-[4cqw] w-[4cqw] shrink-0"
                  >
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </li>
              ))}
            </ul>
            <div className="flex min-w-0 flex-1 flex-col bg-[#f7f9fd] p-[3cqw]">
              <p className="font-heading text-[4.6cqw] font-bold">HR Overview</p>
              <div className="mt-[3cqw] grid grid-cols-3 gap-[1.5cqw]">
                {STATS.map((stat) => (
                  <div key={stat.label} className="rounded-[1.5cqw] bg-white py-[2.5cqw] text-center shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1668c7"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      className="mx-auto h-[6.5cqw] w-[6.5cqw]"
                    >
                      <path d={stat.icon} />
                    </svg>
                    <p className="mt-[1cqw] text-[4.4cqw] font-bold leading-tight">{stat.value}</p>
                    <p className="text-[2.8cqw] leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-[4cqw] flex min-h-[18cqw] flex-1 items-end gap-[1.8cqw] border-b border-l border-slate-200 px-[2cqw]">
                {BARS.map((height, i) => (
                  <span
                    key={i}
                    style={{ height: `${height}%` }}
                    className="flex-1 rounded-t-[0.5cqw] bg-gradient-to-t from-[#1f6fe5] to-[#5aa9f5]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
