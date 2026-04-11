import SectionTitle from "../components/SectionTitle";
import { buttonStyle, cardStyle, inputStyle } from "../styles/ui";
import { formatCurrency, monthLabel } from "../utils/formatters";
import { getJointAdjustedAmount } from "../utils/budget";
import * as XLSX from 'xlsx';
import { useState, useMemo, useRef } from 'react';

export default function TransactionsTab({
  selectedMonth,
  categories,
  accounts,
  transactionForm,
  setTransactionForm,
  addTransaction,
  importTransactions,
  monthlyTransactions,
  deleteTransaction,
}) {
  const importInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      // Assuming headers: Date, Item, Amount, Category, Intent, Account, Notes, Recurring
      const transactionsToImport = jsonData.map((row) => ({
        date: row.Date,
        item: row.Item,
        amount: row.Amount,
        category: row.Category,
        intent: row.Intent,
        account: row.Account,
        notes: row.Notes,
        recurring: row.Recurring,
      }));

      importTransactions(transactionsToImport);
      alert(`${transactionsToImport.length} transactions imported successfully!`);
      event.target.value = "";
    };
    reader.readAsArrayBuffer(file);
  };

  const [filterCategory, setFilterCategory] = useState("");
  const [filterIntent, setFilterIntent] = useState("");
  const [filterAccount, setFilterAccount] = useState("");
  const [sortBy, setSortBy] = useState("date");

  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = monthlyTransactions.filter((transaction) => {
      if (filterCategory && transaction.category !== filterCategory) return false;
      if (filterIntent && transaction.intent !== filterIntent) return false;
      if (filterAccount && transaction.account !== filterAccount) return false;
      return true;
    });

    // Sort transactions
    const sorted = [...filtered];
    if (sortBy === "date-asc") {
      sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "date-desc") {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "amount-asc") {
      sorted.sort((a, b) => a.amount - b.amount);
    } else if (sortBy === "amount-desc") {
      sorted.sort((a, b) => b.amount - a.amount);
    }

    return sorted;
  }, [monthlyTransactions, filterCategory, filterIntent, filterAccount, sortBy]);

  return (
    <div>
      <SectionTitle
        title="Add a transaction"
      />

      <div
        style={{
          ...cardStyle(),
          marginBottom: 20,
          background: "rgba(195, 218, 232, 0.34)",
          border: "1px solid rgba(195, 218, 232, 0.7)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 12,
          }}
        >
          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Date</label>
            <input
              type="date"
              value={transactionForm.date}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, date: e.target.value })
              }
              style={inputStyle()}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Item</label>
            <input
              value={transactionForm.item}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, item: e.target.value })
              }
              style={inputStyle()}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Amount</label>
            <input
              type="number"
              value={transactionForm.amount}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, amount: e.target.value })
              }
              style={inputStyle()}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Category</label>
            <select
              value={transactionForm.category}
              onChange={(e) => {
                const selectedCategory = categories.find(c => c.name === e.target.value);
                setTransactionForm({ 
                  ...transactionForm, 
                  category: e.target.value,
                  intent: selectedCategory?.intent || "Optional"
                });
              }}
              style={inputStyle()}
            >
              {categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Intent</label>
            <select
              value={transactionForm.intent}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, intent: e.target.value })
              }
              style={inputStyle()}
            >
              <option value="Optional">Optional</option>
              <option value="Essential">Essential</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Account</label>
            <select
              value={transactionForm.account}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, account: e.target.value })
              }
              style={inputStyle()}
            >
              {accounts.map((account) => (
                <option key={account} value={account}>
                  {account}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 12, alignItems: "center" }}>
          <label style={{ fontSize: 14 }}>
            <input
              type="checkbox"
              checked={transactionForm.recurring}
              onChange={(e) =>
                setTransactionForm({ ...transactionForm, recurring: e.target.checked })
              }
              style={{ marginRight: 8 }}
            />
            Recurring
          </label>

          <button onClick={addTransaction} style={buttonStyle(true)}>
            Add transaction
          </button>

          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            style={buttonStyle(false, true)}
          >
            Import
          </button>
        </div>

        <input
          ref={importInputRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          style={{ display: "none" }}
        />
      </div>

      <div style={cardStyle()}>
        <h3 style={{ marginTop: 0 }}>Transactions for {monthLabel(selectedMonth)}</h3>

        <div style={{ marginBottom: 16, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Filter by Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              style={inputStyle()}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Filter by Intent</label>
            <select
              value={filterIntent}
              onChange={(e) => setFilterIntent(e.target.value)}
              style={inputStyle()}
            >
              <option value="">All Intents</option>
              <option value="Optional">Optional</option>
              <option value="Essential">Essential</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Filter by Account</label>
            <select
              value={filterAccount}
              onChange={(e) => setFilterAccount(e.target.value)}
              style={inputStyle()}
            >
              <option value="">All Accounts</option>
              {accounts.map((account) => (
                <option key={account} value={account}>
                  {account}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={inputStyle()}
            >
              <option value="date-desc">Date (Newest)</option>
              <option value="date-asc">Date (Oldest)</option>
              <option value="amount-desc">Amount (High to Low)</option>
              <option value="amount-asc">Amount (Low to High)</option>
            </select>
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
              <th style={{ padding: "10px 0" }}>Date</th>
              <th style={{ padding: "10px 0" }}>Item</th>
              <th style={{ padding: "10px 0" }}>Category</th>
              <th style={{ padding: "10px 0" }}>Intent</th>
              <th style={{ padding: "10px 0" }}>Account</th>
              <th style={{ padding: "10px 0" }}>Amount</th>
              <th style={{ padding: "10px 0" }}>Personal share</th>
              <th style={{ padding: "10px 0" }}></th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedTransactions.map((transaction) => (
              <tr key={transaction.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 0" }}>{transaction.date}</td>
                <td style={{ padding: "10px 0" }}>{transaction.item}</td>
                <td style={{ padding: "10px 0" }}>{transaction.category}</td>
                <td style={{ padding: "10px 0" }}>{transaction.intent}</td>
                <td style={{ padding: "10px 0" }}>{transaction.account}</td>
                <td style={{ padding: "10px 0" }}>{formatCurrency(transaction.amount)}</td>
                <td style={{ padding: "10px 0" }}>
                  {formatCurrency(getJointAdjustedAmount(transaction))}
                </td>
                <td style={{ padding: "10px 0" }}>
                  <button
                    onClick={() => deleteTransaction(transaction.id)}
                    style={buttonStyle()}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredAndSortedTransactions.length === 0 && (
              <tr>
                <td colSpan="8" style={{ padding: "16px 0", color: "#6b7280" }}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
