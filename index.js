
function gussing()
{
var inputElement = document.getElementById("inputTxt");
var randm = Math.floor(Math.random()*10)+1;
if(inputElement.value ==randm)
{
    inputElement.value = '';
    var ulItem = document.querySelector("ul");
    ulItem.innerHTML = `<li><b>Well done you guess it right!</b>  Random No. is: ${randm}</li>`
}else{
    inputElement.value = '';
     var ulItem = document.querySelector("ul");
    ulItem.innerHTML = `<li><b>Try Again!</b> Random No. is: ${randm}</li> `
}
}

