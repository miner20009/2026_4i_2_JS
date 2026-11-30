function rysujPiramide(a, cegla) {
    let wynik = '';

    for (let i = a; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            wynik += cegla;
        }
        wynik += '<br>';
    }
    return wynik;
}