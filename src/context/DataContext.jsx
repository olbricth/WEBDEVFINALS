import React, { createContext, useState } from "react";

export const DataContext = createContext();

export function DataProvider({ children }) {
  const [riceStocks, setRiceStocks] = useState([
    { name: "Dinorado", kg: 500, price: 50, supplier: "Supplier A" },
    { name: "Jasmine", kg: 300, price: 60, supplier: "Supplier B" },
  ]);

  const [transactions, setTransactions] = useState([
    { date: "2025-12-10", rice: "Dinorado", qty: 50, total: 2500 },
    { date: "2025-12-09", rice: "Jasmine", qty: 30, total: 1800 },
  ]);

  const [users, setUsers] = useState([
    { username: "olbricth", email: "olbricth@rizentra.com", role: "Administrator", status: "Active", lastLogin: "2025-12-11" },
    { username: "jasmin", email: "jasmin@rizentra.com", role: "Manager", status: "Active", lastLogin: "2025-12-10" },
  ]);

  return (
    <DataContext.Provider value={{ riceStocks, setRiceStocks, transactions, setTransactions, users, setUsers }}>
      {children}
    </DataContext.Provider>
  );
}