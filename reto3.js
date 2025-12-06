let lista = ['hola', 'comida', 'siempre'];
lista.sort((a,b)=> Math.random() >= 0.5? -1:1);
console.log(lista)