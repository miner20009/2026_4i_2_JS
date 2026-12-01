function rysujProstokat(a, b, cegielka){
    let wynik =''
    for (let i=1; i<=a; i++){
        for (let j=1; j<=b; j++){
            wynik += cegielka
        }
        wynik += '<br>'
    }
    return wynik
}///////////////////////////////////

function poleProstokata(a, b) {
    return a * b
}////////////////////////////////////