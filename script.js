
document.querySelectorAll(".nav_item").forEach( (a) => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        a.classList.toggle('active');
        a.querySelector('.dropdown').addEventListener('click', e2 => {
            e2.stopPropagation();
        })
    })
})