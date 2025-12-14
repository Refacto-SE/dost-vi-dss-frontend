import React from "react";

const menuItems = [
  { label: "Dashboard", key: "dashboard", active: true },
  { label: "Upload Proposal", key: "upload" },
  { label: "AI Prediction", key: "prediction" },
  { label: "Recommendations", key: "recommendations" },
  { label: "Projects Database", key: "projects" },
  { label: "Reports / Export", key: "reports" },
  { label: "User Management", key: "users" },
  { label: "Settings", key: "settings" },
];

interface SidebarProps {
  onNavigate?: (page: string) => void;
  activePage?: string;
}

export default function Sidebar({ onNavigate, activePage }: SidebarProps) {
  return (
    <aside className="h-screen w-64 bg-white border-r flex flex-col py-6 px-2 shadow-sm">
      <div className="flex items-center gap-3 px-4 mb-8">
        <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white text-xl font-bold">
          D
        </div>
        <div>
          <div className="font-semibold text-lg text-gray-800 leading-tight">
            DOST VI
          </div>
          <div className="text-xs text-gray-500 leading-tight">
            Decision Support System
          </div>
        </div>
      </div>
      <nav className="flex-1">
        <ul className="space-y-1">
          {menuItems.map((item, idx) => {
            const isActive = activePage === item.key;
            return (
              <li key={item.label}>
                <a
                  href="#"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors
                    ${isActive ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-700"}
                    hover:bg-blue-100 hover:text-blue-900`}
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate(item.key);
                  }}
                >
                  {/* icon removed */}
                  <span className="truncate">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
