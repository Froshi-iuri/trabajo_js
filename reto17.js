function combinaciones(lista, num)
  {
    let ret;
    let res;
    if (num==1){
      ret=lista.split('');
    }
    else{
      let combs = [];
      for(let j=0; j <= lista.length - num; j++){
        let letra = lista[j];
        res = combinaciones(lista.substring(j+1), num-1);
        res = res.map(function(v){return(this+v)},letra);      
        combs.push(res);
      }
      ret = combs.flat();
    }
  return ret
  }