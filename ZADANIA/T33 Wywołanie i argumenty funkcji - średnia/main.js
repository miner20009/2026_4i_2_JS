const pole_n = document.querySelector('#n')
const wynik = document.querySelector('.wynik')
const btn = document.querySelector('button')

btn.addEventListener('click', function () {
    let tekst = pole_n.value
    let wynik_tekst = ''

    if (tekst === null || tekst.trim() === '') {
        wynik_tekst = 'Nie wprowadzono danych!!!'
    } else {
        let elementy = tekst.split(',')
        console.log(elementy)
        let liczby = []
        for (let i = 0; i < elementy.length; i++) {
            let liczba = Number(elementy[i].trim())
            liczby.push(liczba)
        }
        console.log(liczby)
        wynik_tekst = obliczSrednia(...liczby)
    }
    wynik.innerHTML = `Średnia liczb wynosi: ${wynik_tekst}`

})