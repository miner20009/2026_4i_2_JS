const pole_A = document.querySelector('#A')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let A = parseInt(pole_A.value)
    let wynik_tekst = ''
    if (isNaN(A) || A<=0){
        wynik_tekst = 'podaj prawidłowe sane!!!'
    } else{
        wynik_tekst = `Suma liczb od 1 do ${A} wynosi: ${sumaDoA(A)}<br>`
    }
    wynik.innerHTML = wynik_tekst
})