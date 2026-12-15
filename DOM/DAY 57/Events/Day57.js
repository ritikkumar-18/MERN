// const inBar=document.getElementById('text')
// inBar.addEventListener("focus",()=>{
//     console.log('focused')
// })

// inBar.addEventListener('blur',()=>{
//     console.log("Input blur")
// })

// inBar.addEventListener('input',()=>{
//     console.dir(inBar)
// })

// inBar.addEventListener('change',()=>{
//     console.dir(inBar)
// }) 

// inBar.addEventListener('input',()=>{
//     display.innerText=inbar.value
// })


// const form=document.getElementById('form')
// const username=document.getElementById('un')

// form.addEventListener('submit',(e)=>{
//     e.preventDefault()
// })



const sidebar=document.getElementById('sidebar')
sidebar.addEventListener('mouseenter',()=>{
    sidebar.style.width='15vw'
})
sidebar.addEventListener('mouseleave',()=>{
    sidebar.style.width='5vw'
})