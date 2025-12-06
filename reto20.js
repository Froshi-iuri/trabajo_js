function ordenAsc(lista){
   let copia = lista.slice();
   let ordenado;
   copia.sort((a,b) => a>b ? 1 : -1);
   ordenado = lista.every(function(v,i){return v===this[i]}, copia);
   return  ordenado;
}