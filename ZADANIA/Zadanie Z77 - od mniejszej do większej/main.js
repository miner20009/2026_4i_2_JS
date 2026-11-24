
const pole_a = document.querySelector('#a')
const pole_b = document.querySelector('#b')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')
btn.addEventListener('click', function () {

    let a = parseInt(pole_a.value)
    let b = parseInt(pole_b.value)

    wynik.innerHTML = ''
    if (a < b) {
        for (let i = a; i <= b; i++) {
            wynik.innerHTML += i
            if (i < b) {
                wynik.innerHTML += ';'
            }
        }
    } else {
        for (let i = b; i <= a; i++) {
            wynik.innerHTML += i
            if (i < a) {
                wynik.innerHTML += ';'
            }
        }
    }
})
