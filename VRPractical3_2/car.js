class car{
    this.x=x;
    this.y=y;
    this.z=z;

    this.dy = 0.01;

    this.obj = carTemplate.cloneNode(true);
    this.obj.addEventListener("click", ()=> {
        this.drive = true;
    })

    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    scene.append(this.obj);

}
fly(){
    if(this.drive){
        this.y += this.dy;
        this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    }
    }