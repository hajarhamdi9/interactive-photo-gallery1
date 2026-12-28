
function upDate(previewPic) {
    console.log("Mouse over image");

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";

    document.getElementById("image").innerHTML =
        previewPic.alt;
}

function undo() {
    console.log("Mouse out");

    document.getElementById("image").style.backgroundImage = "none";

    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";
}
