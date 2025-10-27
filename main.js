import './style.css'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <h1>Counter App</h1>
    <div class="counter-container">
      <div class="display">
        <span id="counter-value">0</span>
      </div>
      <div class="controls">
        <button id="decrement" type="button">-</button>
        <button id="reset" type="button">Reset</button>
        <button id="increment" type="button">+</button>
      </div>
    </div>
  </div>
`

setupCounter()
