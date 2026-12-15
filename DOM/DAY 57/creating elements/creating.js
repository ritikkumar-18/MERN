const text=document.getElementById('text')
const list=document.getElementById('list')
const btn=document.getElementById('btn')
const del=document.getElementById('del')



btn.addEventListener('click',()=>{
    if(!text.value){
        alert("Please enter some text")
    }
    console.log(text.value)

 // list.innerHTML=list.innerHTML + '<li>${text.value}</li>

const li=document.createElement('li')
li.addEventListener('click',()=>{
    li.remove()
})
li.innerText=text.value
list.append(li)
text.value=''
})


del.addEventListener('click',()=>{
    box.remove()
})


