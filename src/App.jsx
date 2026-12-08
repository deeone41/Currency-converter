import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setResult(null)
    setError("")
  }

  const handleConvert = async () => {
    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount.")
      setResult(null)
      return
    }

    if (fromCurrency === toCurrency) {
      setError("")
      setResult(Number(amount).toFixed(2))
      return
    }

    setLoading(true)
    setError("")
    setResult(null)

    try {
      const params = new URLSearchParams({
        amount: amount,
        from: fromCurrency,
        to: toCurrency,
      })

      const response = await fetch(
        `https://frankfurter.dev{params.toString()}`
      )

      if (!response.ok) {
        throw new Error("Failed to fetch exchange rate.")
      }

      const data = await response.json()
      setResult(data.rates[toCurrency].toFixed(2))
    } catch (err) {
      setError("Error fetching conversion rate. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='container'>
      <section className='card'>
        <h1>Currency Converter</h1>
        <p className='subtitle'>Convert your Currency in real time</p>

        <label>Enter Amount</label>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value)
            setResult(null)
          }}
        />

        <div className='currency-row'>
          <div className='select-group'>
            <label>From</label>
            <select
              value={fromCurrency}
              onChange={(e) => {
                setFromCurrency(e.target.value)
                setResult(null)
              }}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>

          <button type="button" className='swap' onClick={handleSwap}>
            ⇄
          </button>

          <div className='select-group'>
            <label>To</label>
            <select
              value={toCurrency}
              onChange={(e) => {
                setToCurrency(e.target.value)
                setResult(null)
              }}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          className='convert-btn'
          onClick={handleConvert}
          disabled={loading}
        >
          {loading ? "Converting..." : "Convert Currency"}
        </button>

        {error && <p className='error-msg'>{error}</p>}

        <div className='result'>
          <h2>Conversion Result</h2>
          <p>
            {loading
              ? "Calculating..."
              : `${amount || 0} ${fromCurrency} = ${result ?? "0.00"} ${toCurrency}`}
          </p>
        </div>
      </section>
    </div>
  )
}

export default App