const input = document.querySelector('.input')
const btn = document.querySelector('.btn')
const err = document.querySelector('.err')
const box = document.querySelector('.box')
const boxOne = document.querySelector('.boxOne')
const name = document.querySelector('.name')
const btnOne = document.querySelector('.btnOne')
const errOne = document.querySelector('.errOne')
const inputOne = document.querySelector('.inputOne')
const inputTwo = document.querySelector('.inputTwo')
const boxTwo = document.querySelector('.boxTwo')
const btnTwo = document.querySelector('.btnTwo')
const errThree = document.querySelector('.errThree')
const chance = document.querySelector('.chance')
const boxThree = document.querySelector('.boxThree')
const errFive = document.querySelector('.errFive')
// const errSix = document.querySelector('.errSix')

let number = 5


btn.addEventListener('click', function(){
  if(input.value == ''){
    err.innerHTML = 'give your name'

  }else{
   boxOne.style.display = 'block'
   box.style.display = 'none'
   name.innerHTML = input.value
  }
})



btnOne.addEventListener('click', function() {
  if(inputOne.value == ''){
    errOne.innerHTML = 'give a numbe'
  }else{
    boxTwo.style.display = 'block'
    boxOne.style.display = 'none'
    chance.innerHTML = number
  }
})





btnTwo.addEventListener('click', function() {
  
      boxThree.style.display = 'block'
  if(inputOne.value == inputTwo.value){
    errThree.innerHTML = 'second plyer win'
    errFive.innerHTML = 'GAME OVER'
    
  }else{
    number--
    chance.innerHTML = number
    if(number == 0){
      boxTwo.style.display = 'none'
      errThree.innerHTML = 'first plyer win'
      errFive.innerHTML = 'GAME OVER'
    }
  }
})