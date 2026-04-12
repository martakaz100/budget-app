import SectionTitle from "../components/SectionTitle";
import { buttonStyle, cardStyle, inputStyle } from "../styles/ui";
import { formatCurrency } from "../utils/formatters";

export default function SettingsTab({
  accounts,
  categories,
  newAccountName,
  setNewAccountName,
  addAccount,
  deleteAccount,
  newCategoryName,
  setNewCategoryName,
  newCategoryIntent,
  setNewCategoryIntent,
  newCategoryBudget,
  setNewCategoryBudget,
  addCategory,
  deleteCategory,
  resetAllData,
}) {
  return (
    <div>
      <SectionTitle
        title="Settings"
        subtitle="Manage accounts, categories, and app setup."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div style={cardStyle()}>
          <h3 style={{ marginTop: 0 }}>Accounts</h3>

          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
              value={newAccountName}
              onChange={(e) => setNewAccountName(e.target.value)}
              placeholder="Add account"
              style={inputStyle()}
            />
            <button onClick={addAccount} style={buttonStyle(true)}>
              Add
            </button>
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            {accounts.map((account) => (
              <div
                key={account}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 12px",
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                }}
              >
                <span>{account}</span>
                <button onClick={() => deleteAccount(account)} style={buttonStyle()}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={cardStyle()}>
          <h3 style={{ marginTop: 0 }}>Categories</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr 1fr auto",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <input
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Category name"
              style={inputStyle()}
            />

            <select
              value={newCategoryIntent}
              onChange={(e) => setNewCategoryIntent(e.target.value)}
              style={inputStyle()}
            >
              <option value="Essential">Essential</option>
              <option value="Optional">Optional</option>
            </select>

            <input
              type="number"
              value={newCategoryBudget}
              onChange={(e) => setNewCategoryBudget(e.target.value)}
              placeholder="Budget"
              style={inputStyle()}
            />

            <button onClick={addCategory} style={buttonStyle(true)}>
              Add
            </button>
          </div>

          <div style={{ display: "grid", gap: 8, maxHeight: 440, overflowY: "auto" }}>
            {categories.map((category) => (
              <div
                key={category.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto auto",
                  gap: 8,
                  alignItems: "center",
                  padding: "10px 12px",
                  border: "1px solid #e5e7eb",
                  borderRadius: 10,
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{category.name}</div>
                  <div style={{ color: "#6b7280", fontSize: 12 }}>{category.intent}</div>
                </div>
                <div style={{ color: "#6b7280", fontSize: 13 }}>
                  Default: {formatCurrency(category.defaultBudget || 0)}
                </div>
                <button onClick={() => deleteCategory(category.name)} style={buttonStyle()}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 4, display: "flex", justifyContent: "flex-end" }}>
        <button
          onClick={resetAllData}
          style={{
            ...buttonStyle(),
            background: "#dc2626",
            color: "#ffffff",
            boxShadow: "0 10px 20px rgba(220, 38, 38, 0.2)",
          }}
        >
          Reset data
        </button>
      </div>
    </div>
  );
}
