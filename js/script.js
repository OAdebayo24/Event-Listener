const addBtn = document.querySelector("#add")
const subtractBtn = document.querySelector("#subtract")
const resetBtn = document.querySelector("#reset")

const para = document.querySelector("#display-number")

let counter = 1

function addOne() {
  if(counter) {
    para.textContent = counter +=1
  }
}

addBtn.addEventListener("click", addOne)

function subtractOne() {
  if(counter) {
    para.textContent = counter -=1
  }
}

subtractBtn.addEventListener("click", subtractOne)

function resetOne() {
  if(counter) {
    para.textContent = "1"
  }
}

resetBtn.addEventListener("click", resetOne)

