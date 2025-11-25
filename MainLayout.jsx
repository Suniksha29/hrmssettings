// src/MainLayout.jsx
export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f2f3f5] flex justify-center py-8">
      {/* Outer white card */}
      <div className="w-[1200px] bg-white shadow-xl rounded-md overflow-hidden flex">

        {/* SIDEBAR */}
        <aside className="w-64 bg-[#1859d1] text-white flex flex-col">

          {/* HRMS top logo block */}
          <div className="h-24 bg-[#1046a8] flex items-center px-6">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-3">
              <span className="text-xs font-bold text-[#1046a8]">HR</span>
            </div>
            <div className="leading-tight">
              <p className="text-lg font-semibold">HRMS</p>
              <p className="text-[10px] text-blue-100">
                Human Resource Management System
              </p>
            </div>
          </div>

          {/* User info */}
          <div className="px-6 py-5 flex items-center gap-3 border-b border-blue-500/40">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
              <span className="text-sm font-semibold">M</span>
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">Maria</p>
              <p className="text-[11px] text-blue-100 leading-tight">
                HR Manager
              </p>
            </div>
          </div>

          {/* Menu items */}
          <nav className="mt-4 text-sm flex-1">
            {[
              "Dashboard",
              "Chat",
              "Employees",
              "Feed",
              "Recognition",
              "Event",
              "Profile",
              "Settings",
            ].map((item) => {
              const active = item === "Settings";
              return (
                <div
                  key={item}
                  className={`flex items-center px-7 py-3 cursor-pointer select-none
                  ${active ? "bg-[#e8e6e2] text-[#1859d1]" : "hover:bg-white/10"}`}
                >
                  {/* square icon like checkbox */}
                  <span
                    className={`w-4 h-4 border rounded-[3px] mr-3 ${
                      active ? "bg-white border-[#1859d1]" : "border-white/80"
                    }`}
                  />
                  <span>{item}</span>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 px-12 py-10 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
