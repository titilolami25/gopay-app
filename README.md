# React + TypeScript + Vite
# GoPay B2B Food Ordering App

A React + TypeScript B2B food ordering application designed for organizations to manage employee meal purchases within a predefined spending limit.

This project simulates a fintech B2B internal food ordering system where employees can order meals without entering card details, while the company controls spending through a limit system.

---

## 🚀 Features

- Company spending **Limit** enforcement
- Employees can add/remove food items within the limit
- Real-time cart updates with quantity control
- Remaining limit automatically recalculated
- Checkout modal with confirmation
- Toast notification on successful order
- Persistent cart using localStorage
- Clean UI with Tailwind CSS
- Fully typed with TypeScript

---

## 🧠 How It Works

- Each employee has a predefined spending **Limit**
- Items can only be added if the remaining limit allows
- Cart quantity updates adjust the remaining limit automatically
- Orders reset after successful checkout

---

## 🧩 Project Structure

```text
src/
│
├── components/
│   ├── MenuList.tsx       # Displays food items
│   ├── CartSidebar.tsx    # Cart logic and quantity control
│   ├── CheckoutModal.tsx # Checkout confirmation
│   ├── Toast.tsx         # Success notification
│   └── types.ts          # Shared TypeScript types
│
├── App.tsx               # Main state and business logic
└── main.tsx              # App entry point

Installation 

npm install
npm run dev


🔐 Use Case
This app can be use for 

Fintech B2B internal tools
Corporate staff meal systems
Controlled expense platforms
Employee benefit applications

📌 Future Improvements

Backend integration
Role-based access (Admin / Staff)
Paystack or internal wallet integration
Order history dashboard
Mobile-first enhancements


👤 Author

Titilola Okusolubo