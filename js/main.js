let checkboxes = document.querySelectorAll('.checkbox');
let btn_add = document.getElementById('Add-btn');
let btn_close = document.getElementById('Close');
let window_crt = document.getElementById('window')

function window_create() {
    window_crt.style.display = 'flex';
};

function window_hidden() {
    window_crt.style.display = 'none';
};

checkboxes.forEach(function(item) {
    item.addEventListener('click', function() {
        let card = this.closest('.card');
        card.style.display = 'none';
        console.log('Выполнено!!!');
    });
});


btn_add.onclick = window_create;
btn_close.onclick = window_hidden;