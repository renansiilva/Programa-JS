let num = [5,8,4]
num.push(1) //coloca o valor no final do vetor
num.sort() //inverte a ordem
num.length //mostra o tamanho do vetor

/*
console.log(num)
console.log(`o vetor tem ${num.length} posições`)       //mostrar o numeros, tamanho do vetor e o primeiro valor do vetor
console.log(`o primeiro valor do vetor é ${num[0]}`)

for(let pos=0; pos < num.length; pos++) {
    console.log(`na posição ${pos} temos o valor ${num[pos]}`) //mostrar o valor de cada posição do vetor
}

for(let pos in num) {
    console.log(`na posição ${pos} temos o valor ${num[pos]}`)  //mesma coisa que o for de cima, mas mais simples
}
*/

let pos = num.indexOf(8) //mostra a posição do valor 8 no vetor
if(pos == -1) {
    console.log('O valor não foi encontrado!')
} else {
    console.log(`O valor 8 está na posição ${pos}`)
}