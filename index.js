
var numberOfDrumButton = document.querySelectorAll(".drum").length  
for (var i = 0; i < numberOfDrumButton; i++) {

    document.querySelectorAll(".drum")[i].addEventListener("click", function () { 
        
        var buttonInnerHtml = this.innerHTML;

        playSound(buttonInnerHtml)

        addAnimation(buttonInnerHtml);
        }
    )
}

//DETECTING KEYBORD PRESS
document.addEventListener("keypress", function (event) { 
    playSound(event.key)
    addAnimation(event.key);}  
)



function playSound(key){
    switch (key) {
        case "w":
            var audio1 = new Audio('sounds/tom-1.mp3');
            audio1.play();
            break;

        case "a":
            var tom2 = new Audio("sounds/tom-2.mp3")
            tom2.play();
            break;

        case "s":
            var tom2 = new Audio("sounds/tom-3.mp3")
            tom2.play();
            break;

        case "d":
            var tom2 = new Audio("sounds/tom-4.mp3")
            tom2.play();
            break;

        case "j":
            var tom2 = new Audio("sounds/snare.mp3")
            tom2.play();
            break;

        case "k":
            var tom2 = new Audio("sounds/crash.mp3")
            tom2.play();
            break;

        case "l":
            var tom2 = new Audio("sounds/kick-bass.mp3")
            tom2.play();
            break;


        default:  
            console.log(buttonInnerHtml)
            break;
        }
}


function addAnimation(currenyKey) {
    drumClass = document.querySelector("." + currenyKey);
    drumClass.classList.add("pressed");

    setTimeout(function() {drumClass.classList.remove("pressed");}, 400);  
}







