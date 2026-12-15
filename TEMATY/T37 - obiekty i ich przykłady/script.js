
function utworzKarte() {

    // Pobieranie danych z formularza
    let imie = document.getElementById("imie").value;
    let nazwisko = document.getElementById("nazwisko").value;
    let wiek = parseInt(document.getElementById("wiek").value);

    // Sprawdzenie poprawności danych
    if (imie.trim() === "" || nazwisko.trim() === "" || !Number.isInteger(wiek) || wiek < 0) {
        document.getElementById("wynik").innerHTML =
            "<p>Uzupełnij poprawnie wszystkie pola!</p>";
        return;
    }

    // Utworzenie obiektu
    let osoba = {
        imie: imie,
        nazwisko: nazwisko,
        wiek: wiek
    };

    // Wyświetlenie karty
    document.getElementById("wynik").innerHTML = `
        <div class="karta">
            <h2>Karta osoby</h2>
            <p><strong>Imię:</strong> ${osoba.imie}</p>
            <p><strong>Nazwisko:</strong> ${osoba.nazwisko}</p>
            <p><strong>Wiek:</strong> ${osoba.wiek}</p>
        </div>
    `;
}
