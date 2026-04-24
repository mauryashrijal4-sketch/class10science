function ck(el, correct) {
    const options = el.parentElement.querySelectorAll('.qo');
    options.forEach(opt => {
        opt.classList.remove('ok', 'no', 'd');
        opt.classList.add('d');
    });
    if (correct) {
        el.classList.add('ok');
    } else {
        el.classList.add('no');
    }
}

function ta(btn, id) {
    const ans = document.getElementById(id);
    ans.classList.toggle('sh');
}

let slides = document.querySelectorAll('.s');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('on', 'out');
        if (i === index) {
            slide.classList.add('on');
        } else if (i < index) {
            slide.classList.add('out');
        }
    });
    document.getElementById('prevBtn').disabled = index === 0;
    document.getElementById('nextBtn').disabled = index === slides.length - 1;
    document.getElementById('progress').style.width = ((index + 1) / slides.length) * 100 + '%';
    document.getElementById('slideCount').textContent = (index + 1) + ' / ' + slides.length;
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

// Initialize
showSlide(0);