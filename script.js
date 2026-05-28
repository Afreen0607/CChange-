const colors =['red','blue','black','green','aqua','orange','crimson','pink',];
let i=0;
box = document.getElementById('box');
btn = document.getElementById('btn');
let colorName = document.getElementById("colorName");
function change()
{
  if(i!=8){
    i++;
  }
  else{
    i= 0;
  }
  btn.innerHTML = ' change' + i;
  box.style.backgroundColor = colors[i];
  colorName.innerText = colors[i];
}
