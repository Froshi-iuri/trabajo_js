function areaRect(p0,p1,p2,p3){  
  let dists, max, ind, area; 
  dists = new Array(3);  
  dists[0] = distancia(p0, p1);
  dists[1] = distancia(p0, p2);  
  dists[2] = distancia(p0, p3);  
  max = Math.max(...dists);
  ind = dists.indexOf(max);
  dists.splice(ind,1);
  area = dists[0]*dists[1];
  return area;  
}
function distancia(ini, fin){
  let difx, dify;
  difx = ini.x - fin.x;
  dify = ini.y - fin.y;
  let distancia = Math.sqrt(difx*difx + dify*dify);
  return distancia;
}  
let p0,p1,p2,p3, area;
let rectangulo  
p0 = {x: 25, y: 40};
p1 = {x: 10, y: 20};
p2 = {x: 25, y: 20};
p3 = {x: 10, y: 40};
area = areaRect(p0,p1,p2,p3);  
console.log(area);