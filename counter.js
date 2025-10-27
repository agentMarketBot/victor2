export function setupCounter() {
  let counter = 0
  
  const counterDisplay = document.querySelector('#counter-value')
  const incrementBtn = document.querySelector('#increment-btn')
  const decrementBtn = document.querySelector('#decrement-btn')
  const resetBtn = document.querySelector('#reset-btn')
  
  const updateDisplay = () => {
    counterDisplay.textContent = counter
  }
  
  const increment = () => {
    counter += 1
    updateDisplay()
  }
  
  const decrement = () => {
    counter -= 1
    updateDisplay()
  }
  
  const reset = () => {
    counter = 0
    updateDisplay()
  }
  
  incrementBtn.addEventListener('click', increment)
  decrementBtn.addEventListener('click', decrement)
  resetBtn.addEventListener('click', reset)
  
  updateDisplay()
}
