let [...imgs] = document.querySelectorAll('img')
let stopBtn = document.getElementById('stop')
let resumeBtn = document.getElementById('resume')
let count = 0;
let flag = false;
let inter = setInterval(() => {
    if (flag) {
        clearInterval(inter);
        return
    }
    changeImage(imgs)
}, 1000)

stopBtn.addEventListener('click', () => {
    flag = true;
})
resumeBtn.addEventListener('click', () => {
    flag = false;
    inter = setInterval(() => {
        if (flag) {
            clearInterval(inter);
            return
        }
        changeImage(imgs)
    }, 1000)
})


function changeImage(imgs) {
    if (count === 4) {
        imgs[count - 1].classList.toggle('images-hider')
        imgs[0].classList.toggle('images-hider')
        count = 0;
    }
    if (count === 0) {
        count = 0;
        count++
    } else {
        imgs[(count % 4) - 1].classList.toggle('images-hider')
        imgs[(count % 4)].classList.toggle('images-hider')
        count++
    }
}