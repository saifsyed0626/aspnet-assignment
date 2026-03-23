// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your Javascript code.

function moveBox() {
    var box = document.getElementById("box");
    var position = 0;

    var animation = setInterval(frame, 10);

    function frame() {
        if (position >= 300) {
            clearInterval(animation);
        } else {
            position++;
            box.style.left = position + "px";
        }
    }
}
