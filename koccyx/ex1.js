function buildFun(n){
	let res = []
	function createFunction(idx) {
		return function() {
			return idx;
		}
	}
	for (var i = 0; i < n; i++){
		res.push(createFunction(i));
	}
	return res;
}

let fu = buildFun(10);

fu.forEach((elem) => {
    console.log(`i : ${elem()}`);
})


