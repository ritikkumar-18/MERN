const parent=document.getElementById('parent')
const middle=document.getElementById('middle')
const child=document.getElementById("child")

parent.addEventListener('click',(e)=>{
    e.stopPropagation()
    console.log("parent Clicked")
},false)

middle.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("middle Clicked")
},true)

child.addEventListener("click",(e)=>{
    e.stopPropagation()
    console.log("child Clicked")
},false)