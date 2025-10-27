import './style.css'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div class="counter-app">
    <h1>Counter App</h1>
    <div class="counter-display">
      <span id="count-value">0</span>
    </div>
    <div class="counter-controls">
      <button id="decrement-btn" type="button">-</button>
      <button id="reset-btn" type="button">Reset</button>
      <button id="increment-btn" type="button">+</button>
    </div>
  </div>
`

setupCounter()
