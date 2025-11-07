let scrollContainer=document.querySelector(".gallery");
let backBtn = document.getElementById("backBtn");
let nextBtn = document.getElementById("nextBtn")

scrollContainer.addEventListener("wheel",(evt)=> {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
    scrollContainer.style.scrollBehavior = "auto";
});

// scrollContainer.addEventListener("wheel", ...)
// Listens for when the user scrolls the mouse wheel over the gallery.
// evt.preventDefault()
// Prevents the default vertical scrolling of the page.
// scrollContainer.scrollLeft += evt.deltaY;
// Moves the scroll horizontally instead of vertically.
// evt.deltaY means how much the user scrolled up/down.
// A positive value scrolls right.
// A negative value scrolls left.
// scrollContainer.style.scrollBehavior = "auto";
// Disables smooth scrolling (it scrolls immediately as the user moves the wheel).

nextBtn.addEventListener("click", ()=>{
    scrollContainer.style.scrollBehavior ="smooth";
    scrollContainer.scrollLeft += 900;
});

backBtn.addEventListener("click", ()=>{
    scrollContainer.style.scrollBehavior ="smooth";
    scrollContainer.scrollLeft -= 900;
});

//900 means moving 900 pixels in that direction
