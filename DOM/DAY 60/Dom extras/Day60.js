const parent=document.getElementById('parent')
const item=document.getElementById('item')
const list=document.getElementById('list')
const child1=document.getElementById("c1")



console.log(parent.children[0].style.color='red')
console.log(item.closest('ul'))
console.log(item.nextElementSibling)
console.log(item.previousElementSibling)
console.log(list.firstElementChild)
console.log(list.lastElementChild)