const pole_a = document.querySelector('#a')
const pole_wzor = document.querySelector('#wzor')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let a = parseInt(pole_a.value)
    let wzor = pole_wzor.value
    let wynik_text =''

    if (isNaN(a) || a<=0){
        wynik_text ='podaj właściwe dane'
    } else{
        wynik_text = rysujPiramide(a, wzor)
    }
    wynik.innerHTML = wynik_text

})