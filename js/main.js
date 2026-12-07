let btn_add = document.getElementById('Add-btn');
let btn_close = document.getElementById('Close');
let window_crt = document.getElementById('window')
let name_input = document.getElementById('name')
let text_input = document.getElementById('text')
let create_btn = document.getElementById('Create')
let container = document.getElementById('container')


let cards = JSON.parse(localStorage.getItem('cards')) || [];


function window_show() {
    window_crt.style.display = 'flex';
};


function window_hidden() {
    window_crt.style.display = 'none';
};

function load_data() {
    cards.forEach(function(item) {
        let new_card = document.createElement('div');
        new_card.classList.add('card');
        new_card.dataset.id = item.id;
        new_card.innerHTML = `
        <h2>${item.title}</h2>
            <div class="row">
                <p>${item.text}</p>
                <input class="checkbox" type="checkbox">
            </div>    
        `;
        container.append(new_card);
    });
    console.log(cards);
};

function card_create() {
    let name_card = name_input.value;
    let text_card = text_input.value;
    let new_card = document.createElement('div');
    new_card.classList.add('card');
    new_card.innerHTML = `
    <h2>${name_card}</h2>
        <div class="row">
            <p>${text_card}</p>
            <input class="checkbox" type="checkbox">
        </div>    
    `;
    container.append(new_card);
    name_input.value = '';
    text_input.value = '';

    let card = {
        id: Date.now(),
        title: name_card,
        text: text_card
    }
    new_card.dataset.id = card.id;
    cards.push(card)
    let json = JSON.stringify(cards)
    localStorage.setItem('cards', json);
    console.log(cards)
    console.log(json)
    window_hidden();


};

container.addEventListener('click', function(event) {
    if (event.target.classList.contains('checkbox')) {
        let card = event.target.closest('.card');
        let id = card.dataset.id;
        card.remove();
        cards = cards.filter(item => item.id != id);
        localStorage.setItem('cards', JSON.stringify(cards));
    }
});

btn_add.onclick = window_show;
btn_close.onclick = window_hidden;
create_btn.onclick = card_create;
load_data();