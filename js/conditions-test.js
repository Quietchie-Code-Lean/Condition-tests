/* ------------- RedBorder exercise -------------- */

let imgBorder = document.querySelector("#redBorder");

imgBorder.addEventListener('click', function(){
    if(imgBorder.style.border == "" || imgBorder.style.border == "none"){
    imgBorder.style.border = "2px solid red";
} else{
    imgBorder.style.border = "none";
}
});
    
/* --------------- Stickers shop --------------- */

let sticker1 = document.querySelector("#sticker1");
let sticker2 = document.querySelector("#sticker2");
let sticker3 = document.querySelector("#sticker3");
let buySticker = document.querySelector("#checkStickers");
let answerP = document.querySelector("#stickersAnswer");


buySticker.addEventListener('click', function(){
    let totalStickers = Number(sticker1.value) + Number(sticker2.value) + Number(sticker3.value);
    if(totalStickers <= 10){
        answerP.innerHTML = `You have ${totalStickers} stickers`
    }else{
        answerP.innerHTML = "You are buying too many stickers"
    };
    
});

/* ----------- password checked ----------  */

let digit1 = document.querySelector("#digit1");
let digit2 = document.querySelector("#digit2");
let digit3 = document.querySelector("#digit3");