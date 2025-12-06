function toArray(obj){
   let res = [];
   for(item in obj){
      res.push([item, obj[item]])
   }
   return res; 
}