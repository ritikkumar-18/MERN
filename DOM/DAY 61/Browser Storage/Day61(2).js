const dm=document.getElementById('dm')
const lm=document.getElementById('lm')
const heading=document.getElementById('content')
const existingtheme=localStorage.getItem("theme")

if(existingtheme=='dark')
{
    document.body.style.backgroundColor='black'
    heading.style.color='white'
}

dm.addEventListener("click",()=>{
    document.body.style.backgroundColor='black'
    heading.style.color='white'
    localStorage.setItem("theme",'dark')
})

lm.addEventListener("click",()=>{
    document.body.style.backgroundColor='white'
    heading.style.color='black'
    localStorage.setItem('theme','light')
})