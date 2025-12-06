function splitFrase1(frase, anchoMax){  
  let filas=[], pal=0, ind=0 ;
  let palabras = frase.split(' '); 
  filas[0] = '';  
  while(pal < palabras.length-1){
    filas[ind] += palabras[pal]+' ';
    if(anchoMax - filas[ind].length < palabras[pal+1].length){
      filas[ind]= filas[ind].trim();
      ind++;
      filas[ind]='';
    }
    pal++;
  }
  filas[ind] += palabras[pal];
  return filas;
}
function splitFrase2(frase, ancho){  
  let cadena;
  let palabras = frase.split(' ');
  cadena = palabras.reduce((pal, act)=>{ 
            if(pal.length==0){ 
              pal[0] = act
              }
            else{
              if(pal[pal.length-1].length+act.length < ancho){          
                  pal[pal.length-1] += ' '+act;
              }
              else{
                  pal.push(act);          
                 }
            }
           return pal;
            }, [])
  return cadena;
  }