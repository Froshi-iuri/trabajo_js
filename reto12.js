  function existe(subcad, cadena){
    let i = 0;
    let indcar, seguir;
    do{
      indcar = cadena.indexOf(subcad[i]);
      cadena = indcar<0?'':cadena.replace(cadena[indcar],'')
      i++;
    }while(indcar >= 0 && i< subcad.length)
    return indcar >=0;  
  }
  
  function cadMinima(muestra, palabra)
  {
    let grupo='', i =0, j=0, salir, ultInd, res='';
    if(existe(muestra, palabra) && muestra.length < palabra.length){
        ultInd = palabra.length - muestra.length;
        j=0;
        do{
          i = muestra.length;
          do{  
            grupo = palabra.substring(j, j + i);
            salir = existe(muestra, grupo)
            i++;  
          }while( j+i <= palabra.length && !salir)
          if(salir && ((grupo.length < res.length) || res =='')){ res = grupo;}
          j++;
        }while(j <= ultInd)
    }
    return res!=''?res:"No existe";
  }