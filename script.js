
// let blub = document.querySelector(".blub")
// let btn = document.querySelector('button')

// btn.addEventListener("click",()=>{
//   let is = blub.classList.toggle("on");
//   if(is){
//   blub.style.backgroundColor = "yellow";
//     btn.textContent = "off"
//   }else{
//     blub.style.backgroundColor = "transparent";
//     btn.textContent = "On"
//   }

// })
let blub = document.querySelector(".blub")
let btn = document.querySelector('button')

btn.addEventListener("click",()=>{
  let is = blub.classList.contains("on");
 if(is){
    blub.classList.remove("on")
    blub.style.backgroundColor = "transparent";
    btn.textContent = "On"
  }
else{
    blub.classList.add("on")
  blub.style.backgroundColor = "yellow";
    btn.textContent = "off"
  

}
})