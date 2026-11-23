const pole_a = document.querySelector('#a')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')
btn.addEventListener('click', function () {
    let a = parseInt(pole_a.value)
    wynik.innerHTML = 'Wynik: '
    for (let i = 1; i <= 30; i++) {
        wynik.innerHTML += i
        if (i < 30) {
            wynik.innerHTML += ' '
        }
        if (i == a && a >= 1 && a <= 30) {
            break
        }
    }
})
