function getqueryparam(name){
    const urlparams = new URLSearchParams(window.location.search);
    return urlparams.get(name);
}

function createheart(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "Vw"
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";

    document.body.appendChild(heart);
setTimeout(() => {
    heart.remove();
}, 5000);
}



function sendlove() {
    let name = getqueryparam("name") || "someone special"
    let message = document.getElementById("message");
    message.innerHTML = "";
    setTimeout(() => {
        message.style.opacity = 1;
    }, 100);

   for (let i = 0; i < 50; i++) {
    setTimeout(createheart, i * 100);
   }
}


sendlove ();
