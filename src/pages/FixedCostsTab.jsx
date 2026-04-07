import SectionTitle from "../components/SectionTitle";
import { buttonStyle, cardStyle, inputStyle } from "../styles/ui";
import { formatCurrency } from "../utils/formatters";

export default function FixedCostsTab({
  categories,
  accounts,
  fixedCostForm,
  setFixedCostForm,
  addFixedCost,
  fixedCosts,
  deleteFixedCost,
}) {
  return (
    <div>
      <SectionTitle
        title="Fixed Costs"
        subtitle="Recurring bills and predictable payments."
      />

      <div style={{ ...cardStyle(), marginBottom: 20 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 12,
          }}
        >
          <input
            value={fixedCostForm.item}
            onChange={(e) => setFixedCostForm({ ...fixedCostForm, item: e.target.value })}
            placeholder="Item"
            style={inputStyle()}
          />

          <select
            value={fixedCostForm.category}
            onChange={(e) => setFixedCostForm({ ...fixedCostForm, category: e.target.value })}
            style={inputStyle()}
          >
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            value={fixedCostForm.account}
            onChange={(e) => setFixedCostForm({ ...fixedCostForm, account: e.target.value })}
            style={inputStyle()}
          >
            {accounts.map((account) => (
              <option key={account} value={account}>
                {account}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={fixedCostForm.amount}
            onChange={(e) => setFixedCostForm({ ...fixedCostForm, amount: e.target.value })}
            placeholder="Amount"
            style={inputStyle()}
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={addFixedCost} style={buttonStyle(true)}>
            Add fixed cost
          </button>
        </div>
      </div>

      <div style={cardStyle()}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
              <th style={{ padding: "10px 0" }}>Item</th>
              <th style={{ padding: "10px 0" }}>Category</th>
              <th style={{ padding: "10px 0" }}>Account</th>
              <th style={{ padding: "10px 0" }}>Amount</th>
              <th style={{ padding: "10px 0" }}></th>
            </tr>
          </thead>
          <tbody>
            {fixedCosts.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 0" }}>{item.item}</td>
                <td style={{ padding: "10px 0" }}>{item.category}</td>
                <td style={{ padding: "10px 0" }}>{item.account}</td>
                <td style={{ padding: "10px 0" }}>{formatCurrency(item.amount)}</td>
                <td style={{ padding: "10px 0" }}>
                  <button onClick={() => deleteFixedCost(item.id)} style={buttonStyle()}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}