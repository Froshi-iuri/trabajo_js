function existeSuma(lista, suma){
  if(lista.length==0)
    return false;
  if(lista.includes(suma))
    return true;
  let ultimo = lista.pop();
  if( suma > ultimo)
    return existeSuma(lista, suma-ultimo)
  else
    return existeSuma(lista, suma)
}  
  numeros = [1,1,5,4];
  suma = 3;
  console.table(numeros);
  console.log(suma);
  console.log(existeSuma(numeros, suma));