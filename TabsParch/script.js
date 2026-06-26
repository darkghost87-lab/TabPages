const btnsSection = document.querySelector('.btns-selection-section');
const btns = document.querySelectorAll('.btn-select');
const content = document.querySelectorAll('.content');

btnsSection.addEventListener('click', (e) => {
    console.log(e.target.dataset.id);
    const elementId = e.target.dataset.id;
    const element = document.getElementById(elementId);

    content.forEach((item) => {
        item.classList.remove('content-active');
    });
    element.classList.add('content-active');

    btns.forEach((btn) => {
        btn.classList.remove('active-btn');
    });
    e.target.classList.add('active-btn');
});