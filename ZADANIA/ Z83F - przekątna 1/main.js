const pole_n = document.querySelector('#n')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let n = parseInt(pole_n.value)

    if(isNaN(n) || n<=0){
        wynik.innerHTML ='Podaj właściwą liczbe!!!'
    } else{
        wynik.innerHTML = rysujKwadrat(n)
    }
})