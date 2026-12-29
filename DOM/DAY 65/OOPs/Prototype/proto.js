const arr=[]
console.log(arr)
console.log(arr.__proto__) // dunder proto 
console.log(arr.__proto__.__proto__)
console.log(arr.__proto__.__proto__.__proto__)



const str="qwerty"
console.log(String.prototype)
console.log(str.__proto__)
console.log(str.__proto__.__proto__)
console.log(str.__proto__.__proto__.__proto__)


const d=new Date()
console.log(d)
console.log(d.__proto__)
console.log(d.__proto__.__proto__)
console.log(d.__proto__.__proto__.__proto__)