/* RedBorder exercise */

let imgBorder = document.querySelector("#redBorder");

imgBorder.addEventListener('click', function(){
    if(imgBorder.style.border == "" || imgBorder.style.border == "none"){
    imgBorder.style.border = "2px solid red";
} else{
    imgBorder.style.border = "none";
}
});
    
