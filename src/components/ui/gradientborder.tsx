import React from "react";

export function GradientBorder({
  children,
  from,
  via,
  to,
}: {
  children: React.ReactNode;
  from: string;
  via: string;
  to: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br ${from} ${via} ${to} p-[1.5px]`}
    >
      <div className="rounded-2xl bg-white">{children}</div>
    </div>
  );
}
