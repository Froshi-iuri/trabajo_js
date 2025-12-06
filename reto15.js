function insertar(lista){
  let resultado = [];
  lista.forEach(function(item){
      this.push(item); 
      if(item % 2 ==0) 
          this.push(0);
      }, resultado)
return resultado
}