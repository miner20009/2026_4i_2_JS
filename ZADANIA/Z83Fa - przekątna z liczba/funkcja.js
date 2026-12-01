function rysujKwadrat(n, a){
    let wynik=''
    for (let w  = 1; w<=n; w++){
        for (let i = 1; i<= n; i++){
            if (w === i){
                wynik += a
            } else {
                wynik += '0'
            }
        }
        wynik+= '<br>'
    }
    return wynik
}
