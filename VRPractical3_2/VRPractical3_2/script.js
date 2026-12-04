let scene;
let carTemplate;
let mycar;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
   myBox = document.getElementById("carTemplate");
  myBox.r = -45;
  myBox.dr = 1;
  myBox.addEventListener("mouseenter",function(){
    this.rotate = true
  })
  myBox.addEventListener("mouseleave",function(){
    this.rotate = false
  })
  loop();
})

function loop(){
  if(myBox.rotate){
    myBox.r += myBox.dr;
    myBox.setAttribute("rotation",{x:0,y:myBox.r,z:0})
  }
  window.requestAnimationFrame( loop );
}

      
  loop();
})

function loop(){

  mycar.drive();
  window.requestAnimationFrame(loop);
}