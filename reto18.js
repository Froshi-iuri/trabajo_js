function simbEquilibrados(str){
  let inicios  = ["{", "[", "("];
  let cierres  = ["}", "]", ")"];
  let corr =  {'}':'{',']':'[',')':'('};
  let pila =[], ultimo;
  let posError, i= 0;
  posError = cierres.includes(str[0])?0:-1;
  while (i < str.length && posError < 0)      {
    if(inicios.includes(str[i])){
      pila.push(str[i]);
      }
    else{
      if(cierres.includes(str[i])){
        ultimo = pila.pop();
        if (ultimo !== corr[str[i]]){
            posError = i;
        }
      }
    }
  i++;  
  }
 return posError;
}