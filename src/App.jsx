import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Landmark,
  LayoutDashboard,
  LogOut,
  PiggyBank,
  Plus,
  ReceiptText,
  Settings,
  Wallet,
} from "lucide-react";
import { defaultData, monthOptions } from "./data/defaultData";
import DashboardTab from "./pages/DashboardTab";
import TransactionsTab from "./pages/TransactionsTab";
import BudgetTab from "./pages/BudgetTab";
import IncomeTab from "./pages/IncomeTab";
import SavingsTab from "./pages/SavingsTab";
import FixedCostsTab from "./pages/FixedCostsTab";
import SettingsTab from "./pages/SettingsTab";
import { monthLabel, getMonthFromDate } from "./utils/formatters";
import { getJointAdjustedAmount } from "./utils/budget";

const STORAGE_KEY = "budget-tracker-2026-app-v2";
const LEGACY_STORAGE_KEYS = ["budget-tracker-2026-app"];
const STORAGE_VERSION = 2;
const LEGACY_ACCOUNT_NAMES = ["Postale", "Revolut", "CA", "Joint", "Savings"];
const LEGACY_TRANSACTION_ITEMS = ["Carrefour", "EDF", "Restaurants", "Groceries"];
const LEGACY_INCOME_SIGNATURES = [
  { date: "2026-01-23", source: "Salary", amount: 3375.81 },
  { date: "2026-02-25", source: "Salary", amount: 3375.81 },
  { date: "2026-03-25", source: "Salary", amount: 3375.81 },
];
const LEGACY_FIXED_COST_ITEMS = ["Mortgage", "Electricity"];

function getEmptyAppState() {
  return {
    version: STORAGE_VERSION,
    selectedMonth: defaultData.selectedMonth || "2026-03",
    accounts: defaultData.accounts || [],
    categories: defaultData.categories || [],
    budgets: defaultData.budgets || [],
    transactions: defaultData.transactions || [],
    income: defaultData.income || [],
    savings: defaultData.savings || { startingBalance: 0, yearlyGoal: 0, entries: [] },
    fixedCosts: defaultData.fixedCosts || [],
  };
}

function containsLegacySeedData(appState) {
  const hasLegacyAccounts = (appState.accounts || []).some((account) =>
    LEGACY_ACCOUNT_NAMES.includes(account)
  );

  const hasLegacyTransactions = (appState.transactions || []).some(
    (transaction) =>
      LEGACY_TRANSACTION_ITEMS.includes(transaction.item) ||
      LEGACY_ACCOUNT_NAMES.includes(transaction.account)
  );

  const hasLegacyIncome = (appState.income || []).some((entry) =>
    LEGACY_INCOME_SIGNATURES.some(
      (legacyEntry) =>
        entry.date === legacyEntry.date &&
        entry.source === legacyEntry.source &&
        Number(entry.amount) === legacyEntry.amount
    )
  );

  const hasLegacyFixedCosts = (appState.fixedCosts || []).some(
    (item) =>
      LEGACY_FIXED_COST_ITEMS.includes(item.item) || LEGACY_ACCOUNT_NAMES.includes(item.account)
  );

  return hasLegacyAccounts || hasLegacyTransactions || hasLegacyIncome || hasLegacyFixedCosts;
}

function sanitizeAppState(appState) {
  const mergedState = {
    ...getEmptyAppState(),
    ...appState,
  };

  if (containsLegacySeedData(mergedState)) {
    return getEmptyAppState();
  }

  return mergedState;
}

function getInitialData() {
  LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));

  const savedData = localStorage.getItem(STORAGE_KEY);
  if (!savedData) return getEmptyAppState();

  try {
    const parsedData = JSON.parse(savedData);
    if (parsedData?.version === STORAGE_VERSION) {
      return sanitizeAppState(parsedData);
    }
  } catch {
    return getEmptyAppState();
  }

  return getEmptyAppState();
}

const primaryTabs = [
  { label: "Dashboard", shortLabel: "Dash", icon: LayoutDashboard },
  { label: "Transactions", shortLabel: "Trans", icon: ReceiptText },
  { label: "Budget", shortLabel: "Budget", icon: Wallet },
  { label: "Income", shortLabel: "Income", icon: Landmark },
  { label: "Savings", shortLabel: "Save", icon: PiggyBank },
];

const secondaryTabs = [
  { label: "Fixed Costs", icon: ReceiptText },
  { label: "Settings", icon: Settings },
];

const pageDescriptions = {
  Dashboard: "Overview for the current month",
  Transactions: "Add spending and review monthly entries",
  Budget: "Adjust category budgets and monitor spending",
  Income: "Track money coming in across your accounts",
  Savings: "Compare available savings with real transfers",
  "Fixed Costs": "Keep recurring costs visible month to month",
  Settings: "Manage categories, accounts, and reset options",
};

function SidebarButton({ item, activeTab, setActiveTab }) {
  const Icon = item.icon;
  const isActive = activeTab === item.label;

  return (
    <button
      type="button"
      className={`sidebar-link ${isActive ? "is-active" : ""}`}
      onClick={() => setActiveTab(item.label)}
    >
      <Icon size={20} strokeWidth={2.1} />
      <span>{item.label}</span>
    </button>
  );
}

export default function App() {
  const initialData = getInitialData();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [selectedMonth, setSelectedMonth] = useState(initialData.selectedMonth || "2026-03");
  const [accounts, setAccounts] = useState(initialData.accounts || []);
  const [categories, setCategories] = useState(initialData.categories || []);
  const [budgets, setBudgets] = useState(initialData.budgets || []);
  const [transactions, setTransactions] = useState(initialData.transactions || []);
  const [income, setIncome] = useState(initialData.income || []);
  const [savings, setSavings] = useState(initialData.savings || defaultData.savings);
  const [fixedCosts, setFixedCosts] = useState(initialData.fixedCosts || []);

  const [transactionForm, setTransactionForm] = useState({
    date: `${selectedMonth}-01`,
    item: "",
    amount: "",
    category: categories[0]?.name || "",
    intent: categories[0]?.intent || "Optional",
    account: accounts[0] || "",
    notes: "",
    recurring: false,
  });

  const [incomeForm, setIncomeForm] = useState({
    date: `${selectedMonth}-01`,
    source: "",
    amount: "",
    account: accounts[0] || "",
    notes: "",
  });

  const [savingsForm, setSavingsForm] = useState({
    date: `${selectedMonth}-01`,
    added: "",
  });

  const [fixedCostForm, setFixedCostForm] = useState({
    item: "",
    category: categories[0]?.name || "",
    account: accounts[0] || "",
    amount: "",
    frequency: "Monthly",
    recurringDay: 1,
    notes: "",
  });

  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryIntent, setNewCategoryIntent] = useState("Essential");
  const [newCategoryBudget, setNewCategoryBudget] = useState("");
  const [newAccountName, setNewAccountName] = useState("");

  useEffect(() => {
    const appState = sanitizeAppState({
      version: STORAGE_VERSION,
      selectedMonth,
      accounts,
      categories,
      budgets,
      transactions,
      income,
      savings,
      fixedCosts,
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  }, [selectedMonth, accounts, categories, budgets, transactions, income, savings, fixedCosts]);

  const monthlyTransactions = useMemo(
    () => transactions.filter((t) => t.month === selectedMonth),
    [transactions, selectedMonth]
  );

  const monthlyIncome = useMemo(
    () => income.filter((entry) => entry.month === selectedMonth),
    [income, selectedMonth]
  );

  const monthlySavingsEntries = useMemo(
    () => savings.entries.filter((entry) => entry.month === selectedMonth),
    [savings.entries, selectedMonth]
  );

  const adjustedMonthlyExpenseTransactions = useMemo(
    () => monthlyTransactions.filter((t) => Number(t.amount) < 0),
    [monthlyTransactions]
  );

  const totalMonthlyIncome = useMemo(
    () => monthlyIncome.reduce((sum, entry) => sum + Number(entry.amount || 0), 0),
    [monthlyIncome]
  );

  const totalMonthlySpent = useMemo(
    () =>
      adjustedMonthlyExpenseTransactions.reduce(
        (sum, transaction) => sum + Math.abs(getJointAdjustedAmount(transaction)),
        0
      ),
    [adjustedMonthlyExpenseTransactions]
  );

  const totalMonthlySaved = useMemo(
    () => monthlySavingsEntries.reduce((sum, entry) => sum + Number(entry.added || 0), 0),
    [monthlySavingsEntries]
  );

  const availableToSave = totalMonthlyIncome - totalMonthlySpent;

  const totalSavingsTransferred = useMemo(
    () => savings.entries.reduce((sum, entry) => sum + Number(entry.added || 0), 0),
    [savings.entries]
  );

  const currentSavingsBalance = Number(savings.startingBalance || 0) + totalSavingsTransferred;
  const savingsProgress = savings.yearlyGoal
    ? (currentSavingsBalance / savings.yearlyGoal) * 100
    : 0;

  const budgetRows = useMemo(() => {
    const monthBudgets = budgets.filter((b) => b.month === selectedMonth);

    return monthBudgets.map((budget) => {
      const spent = adjustedMonthlyExpenseTransactions
        .filter((t) => t.category === budget.category)
        .reduce((sum, t) => sum + Math.abs(getJointAdjustedAmount(t)), 0);

      const remaining = Number(budget.budget || 0) - spent;
      const percentUsed = budget.budget ? (spent / budget.budget) * 100 : 0;

      return { ...budget, spent, remaining, percentUsed };
    });
  }, [budgets, selectedMonth, adjustedMonthlyExpenseTransactions]);

  const spendByCategoryData = useMemo(() => {
    const grouped = {};
    adjustedMonthlyExpenseTransactions.forEach((transaction) => {
      const amount = Math.abs(getJointAdjustedAmount(transaction));
      grouped[transaction.category] = (grouped[transaction.category] || 0) + amount;
    });

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [adjustedMonthlyExpenseTransactions]);

  const categorySpendSummary = useMemo(() => {
    const byIntent = { Essential: 0, Optional: 0 };

    adjustedMonthlyExpenseTransactions.forEach((transaction) => {
      const amount = Math.abs(getJointAdjustedAmount(transaction));
      if (transaction.intent === "Essential") byIntent.Essential += amount;
      else byIntent.Optional += amount;
    });

    return byIntent;
  }, [adjustedMonthlyExpenseTransactions]);

  function addTransaction() {
    if (!transactionForm.date || !transactionForm.item || !transactionForm.amount) return;

    const newTransaction = {
      id: Date.now(),
      date: transactionForm.date,
      month: getMonthFromDate(transactionForm.date),
      item: transactionForm.item,
      amount: -Math.abs(Number(transactionForm.amount)),
      category: transactionForm.category,
      intent: transactionForm.intent,
      account: transactionForm.account,
      recurring: transactionForm.recurring,
      notes: transactionForm.notes,
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setTransactionForm((prev) => ({
      ...prev,
      item: "",
      amount: "",
      notes: "",
      recurring: false,
    }));
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  function importTransactions(transactionData) {
    const newTransactions = transactionData.map((data) => ({
      id: Date.now() + Math.random(),
      date: data.date,
      month: getMonthFromDate(data.date),
      item: data.item,
      amount: -Math.abs(Number(data.amount)),
      category: data.category,
      intent: data.intent || "Optional",
      account: data.account,
      recurring: data.recurring === "true" || data.recurring === true,
      notes: data.notes || "",
    }));
    setTransactions((prev) => [...newTransactions, ...prev]);
  }

  function addIncome() {
    if (!incomeForm.date || !incomeForm.source || !incomeForm.amount) return;

    const newIncome = {
      id: Date.now(),
      date: incomeForm.date,
      month: getMonthFromDate(incomeForm.date),
      source: incomeForm.source,
      amount: Number(incomeForm.amount),
      account: incomeForm.account,
      notes: incomeForm.notes,
    };

    setIncome((prev) => [newIncome, ...prev]);
    setIncomeForm((prev) => ({ ...prev, source: "", amount: "", notes: "" }));
  }

  function deleteIncome(id) {
    setIncome((prev) => prev.filter((entry) => entry.id !== id));
  }

  function addSavingsEntry() {
    if (!savingsForm.date || !savingsForm.added) return;

    const newEntry = {
      id: Date.now(),
      date: savingsForm.date,
      month: getMonthFromDate(savingsForm.date),
      added: Number(savingsForm.added),
    };

    setSavings((prev) => ({
      ...prev,
      entries: [newEntry, ...prev.entries],
    }));

    setSavingsForm((prev) => ({ ...prev, added: "" }));
  }

  function deleteSavingsEntry(id) {
    setSavings((prev) => ({
      ...prev,
      entries: prev.entries.filter((entry) => entry.id !== id),
    }));
  }

  function addFixedCost() {
    if (!fixedCostForm.item || !fixedCostForm.amount) return;

    const newFixedCost = {
      id: Date.now(),
      item: fixedCostForm.item,
      category: fixedCostForm.category,
      account: fixedCostForm.account,
      amount: -Math.abs(Number(fixedCostForm.amount)),
      frequency: fixedCostForm.frequency,
      recurringDay: Number(fixedCostForm.recurringDay),
      notes: fixedCostForm.notes,
    };

    setFixedCosts((prev) => [newFixedCost, ...prev]);
    setFixedCostForm((prev) => ({ ...prev, item: "", amount: "", notes: "" }));
  }

  function deleteFixedCost(id) {
    setFixedCosts((prev) => prev.filter((item) => item.id !== id));
  }

  function updateBudget(categoryName, value) {
    setBudgets((prev) =>
      prev.map((budget) =>
        budget.month === selectedMonth && budget.category === categoryName
          ? { ...budget, budget: Number(value || 0) }
          : budget
      )
    );
  }

  function addCategory() {
    if (!newCategoryName.trim()) return;

    const category = {
      name: newCategoryName.trim(),
      defaultBudget: Number(newCategoryBudget || 0),
      intent: newCategoryIntent,
    };

    setCategories((prev) => [...prev, category]);
    setBudgets((prev) => [
      ...prev,
      {
        month: selectedMonth,
        category: category.name,
        budget: Number(newCategoryBudget || 0),
      },
    ]);

    setNewCategoryName("");
    setNewCategoryBudget("");
    setNewCategoryIntent("Essential");
  }

  function deleteCategory(name) {
    setCategories((prev) => prev.filter((category) => category.name !== name));
    setBudgets((prev) => prev.filter((budget) => budget.category !== name));
  }

  function addAccount() {
    if (!newAccountName.trim()) return;
    setAccounts((prev) => [...prev, newAccountName.trim()]);
    setNewAccountName("");
  }

  function deleteAccount(name) {
    setAccounts((prev) => prev.filter((account) => account !== name));
  }

  function copyBudgetsToMonth() {
    const existing = budgets.filter((b) => b.month === selectedMonth);
    if (existing.length > 0) return;

    const fallback = categories.map((category) => ({
      month: selectedMonth,
      category: category.name,
      budget:
        budgets.find((b) => b.category === category.name)?.budget ??
        category.defaultBudget ??
        0,
    }));

    setBudgets((prev) => [...prev, ...fallback]);
  }

  function resetAllData() {
    const confirmed = window.confirm("Delete all saved data and reset the app?");
    if (!confirmed) return;

    const emptyState = getEmptyAppState();

    setSelectedMonth(emptyState.selectedMonth);
    setAccounts(emptyState.accounts);
    setCategories(emptyState.categories);
    setBudgets(emptyState.budgets);
    setTransactions(emptyState.transactions);
    setIncome(emptyState.income);
    setSavings(emptyState.savings);
    setFixedCosts(emptyState.fixedCosts);
    setTransactionForm({
      date: `${emptyState.selectedMonth}-01`,
      item: "",
      amount: "",
      category: "",
      intent: "Optional",
      account: "",
      notes: "",
      recurring: false,
    });
    setIncomeForm({
      date: `${emptyState.selectedMonth}-01`,
      source: "",
      amount: "",
      account: "",
      notes: "",
    });
    setSavingsForm({
      date: `${emptyState.selectedMonth}-01`,
      added: "",
    });
    setFixedCostForm({
      item: "",
      category: "",
      account: "",
      amount: "",
      frequency: "Monthly",
      recurringDay: 1,
      notes: "",
    });
    setNewCategoryName("");
    setNewCategoryIntent("Essential");
    setNewCategoryBudget("");
    setNewAccountName("");
    LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyState));
  }

  function handleMonthChange(value) {
    setSelectedMonth(value);
    setTransactionForm((prev) => ({ ...prev, date: `${value}-01` }));
    setIncomeForm((prev) => ({ ...prev, date: `${value}-01` }));
    setSavingsForm((prev) => ({ ...prev, date: `${value}-01` }));
  }

  function renderActiveTab() {
    if (activeTab === "Dashboard") {
      return (
        <DashboardTab
          selectedMonth={selectedMonth}
          totalMonthlyIncome={totalMonthlyIncome}
          totalMonthlySpent={totalMonthlySpent}
          availableToSave={availableToSave}
          totalMonthlySaved={totalMonthlySaved}
          currentSavingsBalance={currentSavingsBalance}
          savings={savings}
          savingsProgress={savingsProgress}
          categorySpendSummary={categorySpendSummary}
          spendByCategoryData={spendByCategoryData}
          monthlyExpenseCount={adjustedMonthlyExpenseTransactions.length}
          monthlyTransferCount={monthlySavingsEntries.length}
        />
      );
    }

    const sharedProps = {
      selectedMonth,
      categories,
      accounts,
    };

    return (
      <div className="workspace-sheet">
        {activeTab === "Transactions" && (
          <TransactionsTab
            {...sharedProps}
            transactionForm={transactionForm}
            setTransactionForm={setTransactionForm}
            addTransaction={addTransaction}
            importTransactions={importTransactions}
            monthlyTransactions={monthlyTransactions}
            deleteTransaction={deleteTransaction}
          />
        )}

        {activeTab === "Budget" && (
          <BudgetTab
            budgetRows={budgetRows}
            copyBudgetsToMonth={copyBudgetsToMonth}
            updateBudget={updateBudget}
          />
        )}

        {activeTab === "Income" && (
          <IncomeTab
            {...sharedProps}
            incomeForm={incomeForm}
            setIncomeForm={setIncomeForm}
            addIncome={addIncome}
            monthlyIncome={monthlyIncome}
            deleteIncome={deleteIncome}
          />
        )}

        {activeTab === "Savings" && (
          <SavingsTab
            savings={savings}
            setSavings={setSavings}
            savingsForm={savingsForm}
            setSavingsForm={setSavingsForm}
            addSavingsEntry={addSavingsEntry}
            deleteSavingsEntry={deleteSavingsEntry}
            availableToSave={availableToSave}
            totalMonthlySaved={totalMonthlySaved}
            currentSavingsBalance={currentSavingsBalance}
          />
        )}

        {activeTab === "Fixed Costs" && (
          <FixedCostsTab
            categories={categories}
            accounts={accounts}
            fixedCostForm={fixedCostForm}
            setFixedCostForm={setFixedCostForm}
            addFixedCost={addFixedCost}
            fixedCosts={fixedCosts}
            deleteFixedCost={deleteFixedCost}
          />
        )}

        {activeTab === "Settings" && (
          <SettingsTab
            accounts={accounts}
            categories={categories}
            newAccountName={newAccountName}
            setNewAccountName={setNewAccountName}
            addAccount={addAccount}
            deleteAccount={deleteAccount}
            newCategoryName={newCategoryName}
            setNewCategoryName={setNewCategoryName}
            newCategoryIntent={newCategoryIntent}
            setNewCategoryIntent={setNewCategoryIntent}
            newCategoryBudget={newCategoryBudget}
            setNewCategoryBudget={setNewCategoryBudget}
            addCategory={addCategory}
            deleteCategory={deleteCategory}
            resetAllData={resetAllData}
          />
        )}
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">MK</div>
          <div>
            <h1 className="brand-title">Money pocket</h1>
            <p className="brand-kicker">Editorial Finance</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {primaryTabs.map((item) => (
            <SidebarButton
              key={item.label}
              item={item}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="primary-action"
            onClick={() => setActiveTab("Transactions")}
          >
            <Plus size={18} strokeWidth={2.5} />
            <span>Add Transaction</span>
          </button>

          <div className="sidebar-utility">
            {secondaryTabs.map((item) => (
              <SidebarButton
                key={item.label}
                item={item}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
            ))}

            <button type="button" className="sidebar-link sidebar-muted">
              <CircleHelp size={19} strokeWidth={2.1} />
              <span>Help</span>
            </button>

            <button type="button" className="sidebar-link sidebar-muted">
              <LogOut size={19} strokeWidth={2.1} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="app-main">
        <div className="main-scroll">
          <header className="topbar">
            <div>
              <h2 className="page-title">{activeTab}</h2>
              <p className="page-subtitle">
                {activeTab === "Dashboard"
                  ? `Overview for ${monthLabel(selectedMonth)}`
                  : pageDescriptions[activeTab]}
              </p>
            </div>

            <div className="topbar-actions">
              <label className="month-pill">
                <select
                  value={selectedMonth}
                  onChange={(event) => handleMonthChange(event.target.value)}
                  aria-label="Selected month"
                >
                  {monthOptions.map((month) => (
                    <option key={month} value={month}>
                      {monthLabel(month)}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} strokeWidth={2.2} />
              </label>

              <div className="icon-button-row">
                <button type="button" className="icon-button" aria-label="Notifications">
                  <Bell size={18} strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Settings"
                  onClick={() => setActiveTab("Settings")}
                >
                  <Settings size={18} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </header>

          {renderActiveTab()}
        </div>

        <nav className="mobile-nav">
          {primaryTabs.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.label;

            return (
              <button
                key={item.label}
                type="button"
                className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveTab(item.label)}
              >
                <Icon size={22} strokeWidth={2.1} />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}

          <button
            type="button"
            className="mobile-plus"
            aria-label="Add transaction"
            onClick={() => setActiveTab("Transactions")}
          >
            <Plus size={28} strokeWidth={2.4} />
          </button>

          {primaryTabs.slice(2, 4).map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.label;

            return (
              <button
                key={item.label}
                type="button"
                className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveTab(item.label)}
              >
                <Icon size={22} strokeWidth={2.1} />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </main>
    </div>
  );
}
