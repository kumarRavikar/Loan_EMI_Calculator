# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite. It estimates the monthly installment, total interest, and total repayment using the reducing-balance EMI formula.

## Features
- Loan amount, annual interest rate, and tenure inputs
- Tenure can be entered in months or years
- Validation for empty, negative, and out-of-range values
- Handles 0% interest separately
- Live EMI, total interest, and total repayment results
- Principal/interest visual breakdown
- Responsive layout for mobile and desktop

## Run locally
1. Install Node.js (18+ recommended).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Create a production build:
   ```bash
   npm run build
   ```

## Formula
Let `P` be principal, `r` be the monthly interest rate (`annual rate / 12 / 100`), and `n` be the number of monthly installments.

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

When the interest rate is 0%, `EMI = P / n`.

`Total interest = (EMI × n) - P`

## Notes
This calculator provides an estimate and does not include processing fees, insurance, taxes, or lender-specific rounding.
