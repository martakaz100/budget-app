import Header from "./components/Header";
import { useEffect, useMemo, useState } from "react";
import { defaultData, monthOptions } from "./data/defaultData";
import { getMonthFromDate } from "./utils/formatters";
import { getJointAdjustedAmount } from "./utils/budget";
import TabNav from "./components/TabNav";
import DashboardTab from "./pages/DashboardTab";
import TransactionsTab from "./pages/TransactionsTab";
import BudgetTab from "./pages/BudgetTab";
import IncomeTab from "./pages/IncomeTab";
import SavingsTab from "./pages/SavingsTab";
import FixedCostsTab from "./pages/FixedCostsTab";
import SettingsTab from "./pages/SettingsTab";

const STORAGE_KEY = "budget-tracker-2026-app";

export default function App() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  const initialData = savedData ? JSON.parse(savedData) : defaultData;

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
    const appState = {
      selectedMonth,
      accounts,
      categories,
      budgets,
      transactions,
      income,
      savings,
      fixedCosts,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  }, [selectedMonth, accounts, categories, budgets, transactions, income, savings, fixedCosts]);

  useEffect(() => {
    setTransactionForm((prev) => ({ ...prev, date: `${selectedMonth}-01` }));
    setIncomeForm((prev) => ({ ...prev, date: `${selectedMonth}-01` }));
    setSavingsForm((prev) => ({ ...prev, date: `${selectedMonth}-01` }));
  }, [selectedMonth]);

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
    adjustedMonthlyExpenseTransactions.forEach((t) => {
      const amount = Math.abs(getJointAdjustedAmount(t));
      grouped[t.category] = (grouped[t.category] || 0) + amount;
    });

    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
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
      id: Date.now() + Math.random(), // unique id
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
    if (["Postale", "Revolut", "CA", "Joint", "Savings"].includes(name)) return;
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
    const confirmed = window.confirm("Delete all saved data and restore starter data?");
    if (!confirmed) return;
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#432F2E",
        color: "#430023",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <Header
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        monthOptions={monthOptions}
        setActiveTab={setActiveTab}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
        <TabNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === "Dashboard" && (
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
          />
        )}

        {activeTab === "Transactions" && (
          <TransactionsTab
            selectedMonth={selectedMonth}
            categories={categories}
            accounts={accounts}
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
            selectedMonth={selectedMonth}
            accounts={accounts}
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
    </div>
  );
}
