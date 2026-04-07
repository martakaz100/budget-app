import { colors } from "../styles/ui";
import MonthSelector from "./MonthSelector";

export default function Header({
  selectedMonth,
  setSelectedMonth,
  monthOptions,
  setActiveTab,
}) {
  return (
    <div
      style={{
        background: "#330A1F",
        borderBottom: `1px solid ${colors.border}`,
        padding: "16px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            background: "#330A1F",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#f2f2f2",
            fontWeight: 700,
          }}
        >
          MK
        </div>

        <div style={{ textAlign: "left" }}>
          <div style={{ fontWeight: 700, color: "#FF99CC" }}>
            Funky budget tracker
          </div>
          <div style={{ fontSize: 12, color: "#FF99CC" }}>
            Personal finance for dumdums
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <MonthSelector
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
          monthOptions={monthOptions}
        />
        <button
          onClick={() => setActiveTab("Settings")}
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: "transparent",
            border: `1px solid ${colors.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#430023",
            fontSize: 18,
          }}
          title="Settings"
        >
          ⚙️
        </button>
      </div>
    </div>
  );
}