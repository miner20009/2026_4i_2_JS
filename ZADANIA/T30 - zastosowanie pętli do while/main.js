const pole_n = document.querySelector('#n')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function () {
    let n = parseInt(pole_n.value)
    wynik.innerHTML = ''
    if (isNaN(n) || n <= 0 || pole_n.value.trim() !== String(n)) {
        wynik.innerHTML = 'Proszę podać dodatnią liczbę całkowitą.'
    } else {
        let i = 1
        let iloczyn = 1
        do {
            iloczyn = iloczyn * i
            wynik.innerHTML += 'Iloczyn liczb od 1 do ' + i +
                ' wynosi: ' + iloczyn + '<br>'
            i++
        } while (i <= n)
    }
})
