const Imge_Element = document.querySelectorAll("img.slide")
let slideIndex = 0
let intervald = null

document.addEventListener("DOMContentLoaded",initializeSlide)

function initializeSlide() {
    if (Imge_Element.length > 0) {
        Imge_Element[slideIndex].classList.add("new")
        setInterval(showSlide,1000)
    }
}
function showSlide() {
    if (slideIndex >= Imge_Element.length ) {
        slideIndex = 0
    }else if (slideIndex < 0) {
        slideIndex = Imge_Element.length - 1
    }
    Imge_Element.forEach(slide => {
        slide.classList.remove("new")
    })
    Imge_Element[slideIndex].classList.add("new")
}
function prevSlider() {
    slideIndex--;
    showSlide()
}
function nextSlider() {
    slideIndex++;
    showSlide()
}

console.log(Imge_Element)