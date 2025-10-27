import './style.css'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <h1>Counter App</h1>
    <div class="counter-container">
      <div class="counter-display">
        <span id="counter-value">0</span>
      </div>
      <div class="counter-controls">
        <button id="decrement-btn" type="button" class="counter-btn">-</button>
        <button id="reset-btn" type="button" class="counter-btn reset">Reset</button>
        <button id="increment-btn" type="button" class="counter-btn">+</button>
      </div>
    </div>
  </div>
`

setupCounter()
