import { useState } from "react";
import "./Dashboard.css";

const MODES = [
  {
    key: "Ezwork",
    label: "Chế độ 1",
    url: "http://localhost:2209/WebRoot/#/dashboard",
    // url: "https://ezwater.vn/ezwork/#/login",
  },
  {
    key: "DataSite",
    label: "Chế độ 2",
    url: "http://localhost:3000/WebRoot/#/dashboard",
  },
  {
    key: "Ezwater",
    label: "Chế độ 3",
    url: "http://localhost:2210/WebRoot/#/dashboard",
  },
  {
    key: "mode4",
    label: "Chế độ 4",
    url: "https://example.com",
  },
];


export default function Dashboard() {
  // Lưu KEY thay vì object để so sánh gọn & đúng
  const [activeKey, setActiveKey] = useState("mode1");

  return (
    <div className="dashboard">
      {/* MENU BAR */}
      <div className="menu-bar">
        {MODES.map((mode) => (
          <button
            key={mode.key}
            className={activeKey === mode.key ? "active" : ""}
            onClick={() => setActiveKey(mode.key)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {/* IFRAME ZONE */}
      <div className="iframe-container">
        {MODES.map((mode) => (
          <iframe
            key={mode.key}
            src={mode.url}
            title={mode.label}
            className={`iframe ${
              activeKey === mode.key ? "show" : "hide"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
