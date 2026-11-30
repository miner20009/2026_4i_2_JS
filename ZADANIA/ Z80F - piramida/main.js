const pole_n = document.querySelector('#n')
const pole_wzor = document.querySelector('#wzor')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let n = parseInt(pole_n.value)
    let wzor = pole_wzor.value
    let wynik_text =''

    if (isNaN(n) || n<=0){
        wynik_text ='podaj właściwe dane'
    } else{
        wynik_text = rysujPiramide(n, wzor)
    }
    wynik.innerHTML = wynik_text

})