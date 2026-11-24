const pole_a = document.querySelector('#a')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click',function (){

    let a = pole_a.value

    wynik.innerHTML = ''

    if (a % 2 != 0) {
        wynik.innerHTML = 'Liczba nieparzysta'
    } else {
        let i = 0
        while (i < a) {
            for (let j = 0; j < a; j++) {
                if ((i < a / 2 && j < a / 2) || (i >= a / 2 && j >= a / 2)) {
                    wynik.innerHTML = '1 '
                } else {
                    wynik.innerHTML = '0 '
                }
            }
            wynik.innerHTML = '<br>'
            i++
        }
    }
})