const imgBox = document.querySelector(".img-box");
const imgWrap = document.querySelector(".img-wrap");
const originalImg = document.getElementById("original-img");
const slider = document.getElementById("slider");

originalImg.style.width = imgBox.offsetWidth + "px";

let isDragging = false;

slider.addEventListener("pointerdown", () => {
    isDragging = true;
});

document.addEventListener("pointerup", () => {
    isDragging = false;
})

document.addEventListener("pointermove", (e) => {
    if(!isDragging){
        return;
    }
    
    const leftSpace = imgBox.offsetLeft;
    let boxWidth = e.pageX - leftSpace;

    if(boxWidth < 0){
        boxWidth = 0;
    }
    if(boxWidth > imgBox.offsetWidth){
        boxWidth = imgBox.offsetWidth;
    }

    imgWrap.style.width = boxWidth + "px";
    slider.style.left = boxWidth + "px";
});

window.addEventListener("resize", () => {
    originalImg.style.width = imgBox.offsetWidth + "px";
});
