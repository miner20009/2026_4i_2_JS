
const pole_tekst = document.querySelector('#tekst')
const pole_cena = document.querySelector('#cena')
const pole_sztuki = document.querySelector('#sztuki')
const wynik = document.querySelector('.wynik')

function obliczZakupy() {
    let tekst = pole_tekst.value
    let cenaTekst = pole_cena.value
    let sztukiTekst = pole_sztuki.value
    let cena = parseFloat(cenaTekst)
    let sztuki = parseInt(sztukiTekst)

    wynik.innerHTML = '<h2>Wynik kalkulatora zakupów</h2>'
    wynik.innerHTML += 'Wprowadzony tekst: ' + tekst + '<br>'

    if (isNaN(tekst)) {
        wynik.innerHTML += 'Czy wartość jest liczbą? Nie<br>'
    } else {
        wynik.innerHTML += 'Czy wartość jest liczbą? Tak<br>'
    }

    wynik.innerHTML += 'Wynik parseInt(): ' + parseInt(tekst) + '<br>'
    wynik.innerHTML += 'Wynik parseFloat(): ' + parseFloat(tekst) + '<br>'

    if (isNaN(cena) || cena <= 0) {
        wynik.innerHTML += 'Nieprawidłowa cena produktu!'
    } else if (
        isNaN(sztuki) || sztuki <= 0 ||
        !Number.isInteger(Number(sztukiTekst))
    ) {
        wynik.innerHTML += 'Nieprawidłowa liczba sztuk!'
    } else {

        let wartosc = cena * sztuki

        wynik.innerHTML += '<br>Cena jednostkowa: ' + cena.toFixed(2) + ' zł<br>'
        wynik.innerHTML += 'Liczba sztuk: ' + sztuki + '<br>'
        wynik.innerHTML += 'Wartość zakupów: ' + wartosc.toFixed(2) + ' zł'
    }
}
