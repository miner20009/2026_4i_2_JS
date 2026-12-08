function obliczSrednia(...liczby) {
    let suma = 0
    for (let i =0; i< liczby.length; i++){
        suma += liczby[i]
    }
    let srednia = suma / liczby.length
    return srednia
}//////////////////////////////////////////
