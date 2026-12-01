const pole_n = document.querySelector('#n')
const pole_a = document.querySelector('#a')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let n = parseInt(pole_n.value)
    let a = parseInt(pole_a.value)

    if(isNaN(n) || n<=0 || isNaN(a) || a<=0 && a>9){
        wynik.innerHTML ='Podaj właściwą liczbe!!!'
    } else{
        wynik.innerHTML = rysujKwadrat(a, n)
    }
})