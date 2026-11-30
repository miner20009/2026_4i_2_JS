function rysujPiramide(n, cegla){
    let wynik =''
    for (let i = 1; i<=n; i++){
        for(let j=1; j<=i; j++){
            wynik+= cegla
        }wynik+='<br>'
    }
    return wynik
}/////////////////////////////////