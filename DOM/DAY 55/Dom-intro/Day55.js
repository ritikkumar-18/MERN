const head =document.getElementById('heading')
console.dir(head)

const head1=document.getElementsByClassName('heading1')
console.log(head1)

const allheadings=document.getElementsByTagName('h2')
console.log(allheadings)


const qsl = document.querySelector('#heading')
console.log(qsl)

const qs=document.querySelector('.heading1')
console.log(qs)

const qs1=document.querySelectorAll('#heading')
console.log(qs1)


//change value of heading and also add tag in it 
const box=document.getElementById('hello')

box.innerText='Hello World'

box.textContent='hello world'

box.innerHTML='<h1>Hello World</h1>'

box.style.color='red'

box.style.border='3px solid red'

console.log(box.getAttribute('id'))

box.setAttribute('class','dabba')

box.setAttribute('style','color:blue; border:3px dotted black; padding:20px')

const p=document.getElementById('box')
const pTag=document.createElement('p')
pTag.innerHTML='This is a paragraph tag'
p.appendChild(pTag)