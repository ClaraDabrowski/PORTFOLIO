const loadingDiv = document.querySelector('.loading');
let count = 0;

const interval = setInterval(() => {
    if (count < 101) {
        loadCount.textContent = count++
        progress.style.width = count++ + '%'
    } else {
        loadingDiv.style.opacity = 0;
        clearInterval(interval)


        setTimeout(() => {
            loadingDiv.style.display = 'none';
        }, 450)
    }
}, 20)







let slideIndex = [1, 1, 1, 1, 1]; 


function showDivs(n, slideClass, projectIndex) {
    let slides = document.getElementsByClassName(slideClass);
    if (n > slides.length) { slideIndex[projectIndex] = 1; }
    if (n < 1) { slideIndex[projectIndex] = slides.length; }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
   
    slides[slideIndex[projectIndex] - 1].style.display = "block";
}


function plusDivs(n) {
    showDivs(slideIndex[0] += n, "mySlides", 0);
}

function plusDivs2(n) {
    showDivs(slideIndex[1] += n, "mySlides2", 1);
}

function plusDivs3(n) {
    showDivs(slideIndex[2] += n, "mySlides3", 2);
}

function plusDivs4(n) {
    showDivs(slideIndex[3] += n, "mySlides4", 3);
}

function plusDivs5(n) {
    showDivs(slideIndex[4] += n, "mySlides5", 4);
}


window.addEventListener('load', function() {
    showDivs(slideIndex[0], "mySlides", 0);
    showDivs(slideIndex[1], "mySlides2", 1);
    showDivs(slideIndex[2], "mySlides3", 2);
    showDivs(slideIndex[3], "mySlides4", 3);
    showDivs(slideIndex[4], "mySlides5", 4);
});