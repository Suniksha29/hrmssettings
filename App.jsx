import MainLayout from "./MainLayout";

function ToggleRow({ label, icon, enabled }) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <span className="text-lg">{icon}</span>
        <span className="text-[15px]">{label}</span>
      </div>

      {/* static toggle switch */}
      <div
        className={`w-24 h-8 rounded-full flex items-center px-1 
        ${enabled ? "bg-[#d4d4d4] justify-end" : "bg-[#e5e5e5] justify-start"}`}
      >
        <div className="w-6 h-6 rounded-full bg-white shadow" />
      </div>
    </div>
  );
}

function TextRow({ label, icon, danger }) {
  return (
    <div
      className={`flex items-center gap-3 py-1.5 cursor-pointer text-[15px] ${
        danger ? "text-[#e53935]" : "text-black"
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

export default function App() {
  return (
    <MainLayout>
      <div className="flex gap-10 h-full">
        {/* LEFT: settings list */}
        <section className="flex-1 max-w-md">
          <h1 className="text-[32px] font-semibold mb-5">Settings</h1>

          <div className="space-y-2 text-sm">
            <ToggleRow icon="🔔" label="Notification" enabled={true} />
            <ToggleRow icon="🌙" label="Dark Mode" enabled={false} />

            <hr className="my-3" />

            <TextRow icon="⭐" label="Rate App" />
            <TextRow icon="🔗" label="Share Link" />
            <TextRow icon="🔒" label="Privacy Policy" />
            <TextRow icon="📄" label="Terms and Conditions" />
            <TextRow icon="🍪" label="Cookies Policy" />
            <TextRow icon="✉️" label="Contact" />
            <TextRow icon="💬" label="Feedback" />

            <hr className="my-3" />

            <div className="flex items-center gap-2 mt-2">
              <span className="w-5 h-5 border border-[#1859d1] rounded-[3px] flex items-center justify-center text-[#1859d1] text-xs">
                ⮌
              </span>
              <TextRow icon="" label="Logout" danger={true} />
            </div>
          </div>
        </section>

        {/* RIGHT: logo + illustration */}
        <section className="flex-1 flex flex-col gap-6 items-center justify-start pt-4">
          {/* HRMS logo */}
          <img
            src="/hrms-logo.png"
            alt="HRMS Logo"
            className="w-[360px] h-[140px] rounded-xl object-cover shadow"
          />

          {/* Illustration */}
          <img
            src="/illustration.png"
            alt="Illustration"
            className="w-[360px] h-[220px] rounded-xl object-cover shadow"
          />
        </section>
      </div>
    </MainLayout>
  );
}
