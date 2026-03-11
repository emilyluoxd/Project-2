let btn = document.getElementById("stopBtn"); //"Find the element on the page with id 'stopBtn' and store it in a variable called btn"
let resetBtn = document.getElementById("resetBtn");
let spinnerEl = document.getElementById("spinner");

btn.addEventListener("click", function() { 
 spinnerEl.style.animationPlayState = "paused"
  let matrix = new WebKitCSSMatrix(getComputedStyle(spinnerEl).transform)
  let angle = Math.round(Math.atan2(matrix.b, matrix.a) * (180 / Math.PI))
  console.log(angle)
  
 

  // if (angle < 10 && angle > -10) {console.log("Success!")} else {console.log("Try again!")}
  

  if (angle < 10 && angle > -10){document.querySelector(".verified").style.display = "block"
  document.querySelector(".failed").style.display = "none"
                                 document.getElementById("overlay").style.display = "flex"
}else{document.querySelector(".verified").style.display = "none"
  document.querySelector(".failed").style.display = "block"
     document.getElementById("overlay").style.display = "flex"}
  

})// "Add a click event listener to the btn variable. When the button is clicked, execute the following function:"



resetBtn.addEventListener("click", function() {
   spinnerEl.style.animationPlayState = "running"
 document.getElementById("overlay").style.display = "none"
  
})