// DRUM VALA PROJECT

// Hame ab events add karana hai like click kare tab .'press' vali class lagani chahiye.

//DETECTING BUTTON PRESS.
var numberOfDrumButton = document.querySelectorAll(".drum").length  //class liyi kyo ki aur specific hota hai like agar "button" hi lete to agar bad me kahi aur button laga te to vaha pe click karane par event lag jata.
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


        default:  // ye if-else ke 'else' jaisa hi hai.
            console.log(buttonInnerHtml)
            break;
        }
}


function addAnimation(currenyKey) {
    drumClass = document.querySelector("." + currenyKey);
    drumClass.classList.add("pressed");

    setTimeout(function() {drumClass.classList.remove("pressed");}, 400);  //ye 1sec ke  bad remove class vala function chala dega.
}
//Now upar ke function se 'pressed' class lag jayegi but 1 dosec bad hatani bhi to chahiye na taki lage button press huaa hai.
// so delay add karo










