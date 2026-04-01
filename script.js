let linhas = document.querySelectorAll("tbody tr");
let trs = document.querySelectorAll("tbody tr");

linhas.forEach(function(linha) {
    let colunas = linha.children;

    let altura = colunas[2].textContent;
    let peso = colunas[3].textContent;

    let imc = peso / (altura * altura);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
        classificacao = "peso normal";
    } else if (imc < 29.9) {
        classificacao = "Sobrepeso";
    } else if (imc < 34.9) {
        classificacao = "Obesidade Grau I";
    } else if (imc < 39.9) {
        classificacao = "Obesidade Grau II";
    } else {
        classificacao = "Obesidade Grau III";
    }

    colunas[4].textContent = imc.toFixed(2);
    colunas[5].textContent = classificacao;
});



// ITERADOR
trs.forEach(tr => {
    let filhos = tr.children
    
    let classificacao = filhos[5]
    let pai = classificacao.parentNode
       
    if(classificacao.textContent == 'Abaixo do peso'){
        classificacao.style.backgroundColor = '#eec6c6'

    } else if(classificacao.textContent == 'peso normal'){
       pai.style.backgroundColor = 'Branca'

    }  else if(classificacao.textContent == 'Sobrepeso'){
       pai.style.backgroundColor = '#edf4d8'

    } else if(classificacao.textContent == 'Obesidade Grau I'){
       pai.style.backgroundColor = '#cb9c9c'

    } else if(classificacao.textContent == 'Obesidade Grau II'){
       pai.style.backgroundColor = '#6f3939'

    } else if(classificacao.textContent == 'Obesidade Grau III'){
       pai.style.backgroundColor = '#350a0a'
    } else{ 
        pai.style.backgroundColor = ''
    
    }
})
