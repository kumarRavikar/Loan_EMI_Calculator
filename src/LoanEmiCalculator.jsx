import { useMemo, useState } from 'react';
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw } from 'lucide-react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});

export default function LoanEmiCalculator() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [tenureUnit, setTenureUnit] = useState('years');
  const [submitted, setSubmitted] = useState(false);

  const principal = Number(amount);
  const annualRate = Number(rate);
  const months = Number(tenure) * (tenureUnit === 'years' ? 12 : 1);

  const errors = {
    amount: !amount || !Number.isFinite(principal) || principal <= 0
      ? 'Enter a loan amount greater than ₹0.' : '',
    rate: rate === '' || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100
      ? 'Enter an annual rate between 0% and 100%.' : '',
    tenure: !tenure || !Number.isFinite(months) || months <= 0 || !Number.isInteger(months) || months > 600
      ? 'Enter a valid tenure (up to 50 years).' : ''
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const result = useMemo(() => {
    if (hasErrors) return null;
    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * (1 + monthlyRate) ** months /
        ((1 + monthlyRate) ** months - 1);
    const totalPayment = emi * months;
    return { emi, totalPayment, totalInterest: totalPayment - principal, months };
  }, [principal, annualRate, months, hasErrors]);

  const reset = () => {
    setAmount('0'); setRate('0'); setTenure('0');
    setTenureUnit('years'); setSubmitted(false);
  };

  const update = (setter) => (event) => {
    setter(event.target.value);
    setSubmitted(true);
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-icon"><Calculator size={20} /></span> FinCalc</div>
        <span className="topbar-note">Simple tools for smarter decisions</span>
      </header>

      <section className="intro">
        <span className="eyebrow">LOAN PLANNING TOOL</span>
        <h1>Loan EMI Calculator</h1>
        <p>Plan your repayments with a clear view of your monthly EMI and total loan cost.</p>
      </section>

      <section className="calculator-card">
        <div className="form-panel">
          <div className="panel-heading">
            <div><h2>Loan details</h2><p>Adjust the values to calculate your EMI.</p></div>
            <button className="reset-button" onClick={reset} type="button"><RotateCcw size={15} /> Reset</button>
          </div>

          <label htmlFor="amount">Loan amount</label>
          <div className="input-wrap">
            <IndianRupee size={18} />
            <input id="amount" type="number" min="1" step="1000" value={amount}
              onChange={update(setAmount)} placeholder="e.g. 500000" />
          </div>
          {submitted && errors.amount && <p className="error">{errors.amount}</p>}

          <div className="label-row"><label htmlFor="rate">Interest rate (per year)</label></div>
          <div className="input-wrap">
            <Percent size={18} />
            <input id="rate" type="number" min="0" max="100" step="0.1" value={rate}
              onChange={update(setRate)} placeholder="e.g. 8.5" />
            <span className="input-suffix">% p.a.</span>
          </div>
          {submitted && errors.rate && <p className="error">{errors.rate}</p>}

          <div className="label-row"><label htmlFor="tenure">Loan tenure</label></div>
          <div className="tenure-row">
            <div className="input-wrap tenure-input">
              <CalendarDays size={18} />
              <input id="tenure" type="number" min="1" step="1" value={tenure}
                onChange={update(setTenure)} placeholder="e.g. 5" />
            </div>
            <select aria-label="Tenure unit" value={tenureUnit}
              onChange={(e) => { setTenureUnit(e.target.value); setSubmitted(true); }}>
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          {submitted && errors.tenure && <p className="error">{errors.tenure}</p>}

          <div className="helper-note">Use the annual interest rate offered by your lender.</div>
        </div>

        <div className="result-panel">
          <div className="result-heading"><span className="result-icon"><Calculator size={18} /></span><span>YOUR ESTIMATED EMI</span></div>
          {result ? <>
            <div className="emi-value">{currency.format(result.emi)}<small> / month</small></div>
            <p className="result-caption">Your estimated monthly installment</p>
            <div className="result-divider" />
            <div className="metric"><span>Total interest</span><strong>{currency.format(result.totalInterest)}</strong></div>
            <div className="metric"><span>Total repayment</span><strong>{currency.format(result.totalPayment)}</strong></div>
            <div className="metric"><span>Loan duration</span><strong>{result.months} months</strong></div>
            <div className="cost-bar" aria-label="Principal and interest breakdown">
              <span style={{ width: `${principal / result.totalPayment * 100}%` }} />
              <span style={{ width: `${result.totalInterest / result.totalPayment * 100}%` }} />
            </div>
            <div className="legend"><span><i className="principal-dot" /> Principal</span><span><i className="interest-dot" /> Interest</span></div>
          </> : <div className="invalid-state">Enter valid loan details to see your EMI estimate.</div>}
          <p className="disclaimer">This is an estimate for planning purposes. Your lender may apply fees, taxes, or different rounding rules.</p>
        </div>
      </section>
      <footer>Built with React · EMI is calculated using the reducing-balance method.</footer>
    </main>
  );
}
