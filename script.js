// Задание 1
console.log(document.getElementById('string-3').textContent);
console.log(document.getElementById('string-5').textContent);
console.log(document.getElementById('string-2').textContent);
console.log(document.getElementById('string-6').textContent);
console.log(document.getElementById('string-4').textContent);
console.log(document.getElementById('string-1').textContent);

// Задание 2
let elements = document.getElementById('task-2').getElementsByClassName('element');

for (let i = 0; i < elements.length; i++) {
    if (i < 3) {
        elements[i].style.color = 'red';
    } else {
        elements[i].style.color = 'green';
    }
}

// Задание 3 + бонус
let container = document.getElementById('container');
let colors = ['red', 'green', 'blue', 'orange', 'purple'];

for (let i = 1; i <= 5; i++) {
    let element = document.createElement('div');
    element.classList.add('element');
    element.textContent = 'Element ';

    let index = document.createElement('span');
    index.textContent = i;
    index.style.color = colors[i - 1];

    element.appendChild(index);
    container.appendChild(element);
}
