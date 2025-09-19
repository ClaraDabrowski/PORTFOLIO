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
