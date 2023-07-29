import { changeInputOne, changeInputTwo } from "./app.js"
  
export function add() {
  let a = changeInputOne()
  let b = changeInputTwo()
  return a + b
}
export function subtract() {
  let a = changeInputOne()
  let b = changeInputTwo()
  return a - b
}
export function multiply() {
  let a = changeInputOne()
  let b = changeInputTwo()
  return a * b
}
export function divide() {
  let a = changeInputOne()
  let b = changeInputTwo()
  return a / b
}