// const button=document.getElementById('btn')
// button.addEventListener('click',()=>{
//     alert('hello')
// })


const moon=document.getElementById('moon')
const sun=document.getElementById('sun')
const text=document.getElementById('text')

moon.addEventListener('click',()=>{
    text.style.color='white'
    document.body.style.backgroundColor='black'
    console.log(moon)
})
sun.addEventListener('click',()=>{
    text.style.color='black'
    document.body.style.backgroundColor='white'
    console.log(moon)
})