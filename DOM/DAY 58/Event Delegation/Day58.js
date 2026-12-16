const prod=document.getElementById('cont')
prod.addEventListener("click",(e)=>{
    if(e.target.nodeName=='MAIN'){
        return
    }
    alert(e.target.innerText + " Added to the cart")
})