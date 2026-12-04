"use client";

import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatRupiah } from "@/lib/format";

const CHART_COLORS = [
  "#FF5E00",
  "#1D1D1D",
  "#FFBB05",
  "#16A34A",
  "#2563EB",
];

function CustomBudgetTooltip({ active, payload, totalTarget }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  const amount = Math.round(((totalTarget || 0) * (item.percent || 0)) / 100);

  return (
    <div className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs shadow-md">
      <p className="font-bold text-neutral-950">{item.label}</p>
      <p className="mt-0.5 font-semibold text-orange-600">
        {item.percent}% &bull; {formatRupiah(amount)}
      </p>
    </div>
  );
}

export function BudgetDonutChart({ allocation = [], totalTarget = 0 }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!Array.isArray(allocation) || allocation.length === 0) {
    return null;
  }

  return (
    <div className="grid items-center gap-6 rounded-xl border border-neutral-200/80 bg-neutral-50/40 p-5 sm:grid-cols-12">
      <div className="relative h-52 sm:col-span-5">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocation}
                dataKey="percent"
                nameKey="label"
                innerRadius={52}
                outerRadius={82}
                paddingAngle={2}
                stroke="none"
              >
                {allocation.map((entry, idx) => (
                  <Cell
                    key={entry.label || idx}
                    fill={entry.colorHex || CHART_COLORS[idx % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomBudgetTooltip totalTarget={totalTarget} />} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full" />
        )}

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs text-neutral-500">Total RAB</span>
          <span className="font-display text-sm font-extrabold text-neutral-950">
            {formatRupiah(totalTarget)}
          </span>
        </div>
      </div>

      <div className="space-y-3 sm:col-span-7">
        {allocation.map((item, idx) => {
          const estAmount = Math.round(
            (Number(totalTarget || 0) * (item.percent || 0)) / 100
          );
          const color =
            item.colorHex || CHART_COLORS[idx % CHART_COLORS.length];
          return (
            <div
              key={item.label || idx}
              className="flex items-center justify-between gap-3 text-xs sm:text-sm"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="truncate font-semibold text-neutral-800">
                  {item.label}
                </span>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-display font-extrabold text-neutral-950">
                  {item.percent}%
                </span>
                <span className="ml-2 text-xs text-neutral-500">
                  ({formatRupiah(estAmount)})
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectGanttChart({ roadmap = [] }) {
  if (!Array.isArray(roadmap) || roadmap.length === 0) {
    return null;
  }

  const totalMonths = 6;
  const count = roadmap.length;

  return (
    <div className="rounded-xl border border-neutral-200/80 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-3">
        <p className="text-sm font-bold text-neutral-950">
          Gantt Chart Pelaksanaan (6 Bulan)
        </p>
        <div className="flex items-center gap-4 text-xs text-neutral-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            Selesai
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
            Berjalan
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            Rencana
          </span>
        </div>
      </div>

      {/* Month Axis Header */}
      <div className="mt-4 hidden grid-cols-12 items-center gap-3 text-xs font-semibold text-neutral-500 sm:grid">
        <div className="col-span-5">Tahapan</div>
        <div className="col-span-7 grid grid-cols-6 text-center">
          {[1, 2, 3, 4, 5, 6].map((m) => (
            <span key={m}>Bln {m}</span>
          ))}
        </div>
      </div>

      {/* Gantt Rows */}
      <div className="mt-3 space-y-3">
        {roadmap.map((step, idx) => {
          const defaultStart = Math.min(
            totalMonths,
            Math.max(1, Math.floor((idx * totalMonths) / count) + 1)
          );
          const defaultDuration = Math.max(
            1,
            Math.ceil(totalMonths / count)
          );

          const startMonth = Math.min(
            totalMonths,
            Math.max(1, Number(step.startMonth) || defaultStart)
          );
          const durationMonths = Math.min(
            totalMonths - startMonth + 1,
            Math.max(1, Number(step.durationMonths) || defaultDuration)
          );

          const leftPercent = ((startMonth - 1) / totalMonths) * 100;
          const widthPercent = (durationMonths / totalMonths) * 100;

          const barColor =
            step.status === "selesai"
              ? "bg-green-500"
              : step.status === "berjalan"
              ? "bg-orange-500"
              : "bg-neutral-300";

          return (
            <div
              key={idx}
              className="grid items-center gap-2 sm:grid-cols-12 sm:gap-3"
            >
              <div className="sm:col-span-5">
                <p className="truncate text-xs font-bold text-neutral-900 sm:text-sm">
                  {idx + 1}. {step.title}
                </p>
                <p className="text-xs text-neutral-500 sm:hidden">
                  Bulan {startMonth}
                  {durationMonths > 1
                    ? `–${startMonth + durationMonths - 1}`
                    : ""}
                </p>
              </div>

              <div className="relative h-7 overflow-hidden rounded-lg bg-neutral-50 sm:col-span-7">
                <div className="pointer-events-none absolute inset-0 grid grid-cols-6">
                  {[1, 2, 3, 4, 5, 6].map((m) => (
                    <div
                      key={m}
                      className="border-r border-neutral-200/60 last:border-r-0"
                    />
                  ))}
                </div>
                <div
                  className={`absolute top-1.5 bottom-1.5 flex items-center rounded-md px-2 text-[11px] font-bold ${
                    step.status === "rencana" ? "text-neutral-800" : "text-white"
                  } ${barColor}`}
                  style={{
                    left: `${leftPercent}%`,
                    width: `${widthPercent}%`,
                  }}
                >
                  <span className="truncate">
                    B{startMonth}
                    {durationMonths > 1
                      ? `–B${startMonth + durationMonths - 1}`
                      : ""}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
