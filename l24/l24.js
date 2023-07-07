let toDOList = ['заправить кровать', 'позавтракать', 'выполнить задачу из урока'];

toDOList.push('сходить в магазин');
toDOList.unshift('отдохнуть');
toDOList.pop();
toDOList.shift();

for (const task of toDOList) {
	console.log(task);
}