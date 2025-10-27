export function setupCounter() {
  let count = 0
  
  const displayElement = document.querySelector('#counter-value')
  const incrementBtn = document.querySelector('#increment')
  const decrementBtn = document.querySelector('#decrement')
  const resetBtn = document.querySelector('#reset')
  
  const updateDisplay = () => {
    displayElement.textContent = count
  }
  
  const increment = () => {
    count += 1
    updateDisplay()
  }
  
  const decrement = () => {
    count -= 1
    updateDisplay()
  }
  
  const reset = () => {
    count = 0
    updateDisplay()
  }
  
  incrementBtn.addEventListener('click', increment)
  decrementBtn.addEventListener('click', decrement)
  resetBtn.addEventListener('click', reset)
  
  updateDisplay()
}
