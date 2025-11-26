import { useState } from 'react'
import '../styles/TemperatureConverter.css'

function TemperatureConverter() {
  const [celsius, setCelsius] = useState('')
  const [fahrenheit, setFahrenheit] = useState('')

  // Обработчик изменения Цельсия
  const handleCelsiusChange = (e) => {
    const value = e.target.value

    if (value === '' || value === '-') {
      setCelsius(value)
      setFahrenheit('')
      return
    }

    if (isNaN(Number(value))) {
      return
    }

    setCelsius(value)
    const f = (parseFloat(value) * 9) / 5 + 32
    setFahrenheit(f.toFixed(2))
  }

  // Обработчик изменения Фаренгейта
  const handleFahrenheitChange = (e) => {
    const value = e.target.value

    if (value === '' || value === '-') {
      setFahrenheit(value)
      setCelsius('')
      return
    }

    if (isNaN(Number(value))) {
      return
    }

    setFahrenheit(value)
    const c = ((parseFloat(value) - 32) * 5) / 9
    setCelsius(c.toFixed(2))
  }

  // Функция очистки
  const clearInputs = () => {
    setCelsius('')
    setFahrenheit('')
  }

  return (
    <div className="container">
      <h1>🌡️ Конвертер температур</h1>

      <div className="form-group">
        <label htmlFor="celsius">Цельсий (°C)</label>
        <input
          type="number"
          id="celsius"
          value={celsius}
          onChange={handleCelsiusChange}
          placeholder="Введите температуру в °C"
        />
      </div>

      <div className="form-group">
        <label htmlFor="fahrenheit">Фаренгейт (°F)</label>
        <input
          type="number"
          id="fahrenheit"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
          placeholder="Введите температуру в °F"
        />
      </div>

      <div className="info-box">
        <strong>Формулы преобразования:</strong>
        <div className="formula">°F = (°C × 9/5) + 32</div>
        <div className="formula">°C = (°F - 32) × 5/9</div>
      </div>

      <button onClick={clearInputs}>Очистить</button>
    </div>
  )
}

export default TemperatureConverter
