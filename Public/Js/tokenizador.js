function tokenizador(texto){
    const tokens = [];
    let numeroActual = '';

    for(let i = 0; i < texto.length; i++){
        const letra = texto[i];
        
        if(letra >= '0' && letra <= '9'){
            numeroActual += letra;
        }else{
            if(numeroActual !== ''){
                tokens.push({ tipo: 'numero', valor: parseFloat(numeroActual)});
                numeroActual = '';
            }
            tokens.push({ tipo: 'operador', valor: letra});
        }
        console.log(tokens);
    }
    if(numeroActual !== ''){
        tokens.push({ tipo: 'numero', valor: parseFloat(numeroActual)});
    }

    return tokens;
}

console.log(tokenizador("12+3"));