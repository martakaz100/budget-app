import { colors } from "../styles/ui";

export default function TabNav({ activeTab, setActiveTab }) {
  const tabs = [
    "Dashboard",
    "Transactions",
    "Budget",
    "Income",
    "Savings",
    "Fixed Costs",
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: 6,
        marginBottom: 24,
        background: "#FFFFFF",
        borderRadius: 999,
        width: "fit-content",
        boxShadow: "0 6px 16px rgba(67, 0, 35, 0.06)",
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab;

        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 18px",
              border: "none",
              borderRadius: 999,
              background: isActive ? "#430023" : "transparent",
              color: isActive ? "#FFFFFF" : colors.text,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 14,
              transition: "all 0.2s ease",
              boxShadow: isActive
                ? "0 6px 14px rgba(67, 0, 35, 0.18)"
                : "none",
            }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}