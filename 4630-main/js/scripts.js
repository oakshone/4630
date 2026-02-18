const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#theButton');

btnElement.addEventListener('click', () => {
    btnElement.classList.toggle('open');
    navElement.classList.toggle('open');
})

// current year in footer
const theTime = new Date();
document.querySelector('#year').textContent = theTime.getFullYear();

