const pole_a = document.querySelector('#a')
const pole_b = document.querySelector('#b')
const pole_cegielka = document.querySelector('#cegielka')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let a = parseInt(pole_a.value)
    let b = parseInt(pole_b.value)
    let cegielka = pole_cegielka.value


    if (isNaN(a) || isNaN(b)) {
        wynik.innerHTML ='Podaj prawidlowe dane!!!!1'
    } else {
       wynik.innerHTML = `${rysujProstokat(a, b, cegielka) + '<br>Pole prostokąta =' + poleProstokata(a, b)}`
    }




})