const pole_x = document.querySelector('#x')
const pole_y = document.querySelector('#y')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function (){

    let x = pole_x.value
    let y = pole_y.value

    wn = ''

    if (isNaN(x) || isNaN(y) || isNaN(y == 0)){
        wn = ('Błędne dane')
    }else {
        wn += ('x = ' + x + '<br>')
        wn += ('y = ' + y + '<br>')
        wn += ('Suma = ' + suma(x, y) + '<br>')
        wn += ('Różnica = ' + roznica(x, y) + '<br>')
        wn += ('Iloczyn = ' + iloczyn(x, y) + '<br>')
        wn += ('Iloraz = ' + iloraz(x, y) + '<br>')
    } wynik.innerHTML= wn

})