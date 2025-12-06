let colores = ["blanco", "verde", "rojo", "verde", "verde", "rojo", "verde","azul"]
function contar(valores){
  let conteo={};
  let conjunto = new Set(valores);
  let opciones = Array.from(conjunto);
  for(i=0; i< opciones.length; i++){
    conteo[opciones[i]]=0;      
    for(let j=0; j< valores.length; j++){
      if (valores[j] == opciones[i]){
            conteo[opciones[i]]++;
          }
    }
  }
  return conteo;
}  
function ordenar(cuenta){
  let i=0;
  let aux = {};
  let lista =[]; 
  let ordenado = [];
  for(key in cuenta){
    aux = {};
    aux.nombre = key; 
    aux.valor = cuenta[key]; 
    lista.push(aux);
    }
  lista.sort((a,b)=> a.valor > b.valor? -1:1);
  ordenado = lista.map((v,i,l)=>{
      let obj={}; 
      obj[v.nombre]=v.valor; 
      return obj})
  return ordenado;
}
let recuento = contar(colores);  
let lista = ordenar(recuento);
console.log(lista);
