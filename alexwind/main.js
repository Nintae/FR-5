// #6 Практика Code Wars 2 Задача

function getAverage(marks) {

  let Equal = 0;

for (let i = 0; i < marks.length; i++) {
  Equal = Equal + marks[i];     
}
let average = Equal / marks.length;
return Math.floor(average);
}

// #6 Практика Code Wars 1 Задача

function buildFun(n){
    arr = [];


    
    for (let i = 0; i< n; i++){
    
		arr.push(function(){
			return i;
		})        
	}
    return arr;
}