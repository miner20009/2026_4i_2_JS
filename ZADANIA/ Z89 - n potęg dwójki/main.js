const pole_n = document.querySelector('#n');
const wynik = document.querySelector('.wynik');
const btn = document.querySelector('button');

btn.addEventListener('click', function () {

    let n = parseInt(pole_n.value);
    wynik.innerHTML = '';

    if (isNaN(n) || n <= 0) {
        wynik.innerHTML = 'Podaj właściwą wartość';
    } else {
        let i = 1;
        while (i <= n) {
            wynik.innerHTML += `2<sup>${i}</sup> = ${Math.pow(2, i)}<br>`;
            i++;
        }
    }

});
