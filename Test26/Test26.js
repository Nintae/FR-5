const list = [ 
	{name: 'create a post', status: 'In progress', priority: 'low'}, 
  {name: 'test', status: 'Done', priority: 'high'} ,
  {name: 'test a programm', status: 'In progress', priority: 'low'}
];

function addTusk (newName, newStatus, newPriority) {
list.push({name: newName, status: newStatus, priority: newpriority});
}

function deleteTusk(zeroTusk) {
	const findTusk = list.findIndex(element => element.name === zeroTusk)
list.splice(findTusk, 1)
} 
function changeStatus(zetTusk, newStatus) {
	const b =  list.find(elemnt => element.name === zetTusk)
b.status = newStatus
}


function showList() {
list.forEach(name => console.log(name))
}	


addTusk(name: 'play Diablo 4', status: 'Done', priority: 'hight')
deleteTusk('create a post')
changeStatus('test a program', 'To_Do')
showList()
