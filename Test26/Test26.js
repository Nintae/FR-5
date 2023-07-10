const list = [ 
	{name: 'create a post', status: 'In progress', priority: 'low'}, 
  {name: 'test', status: 'To do', priority: 'high'} ,
  {name: 'test a programm', status: 'Done'  , priority: 'low'}
];



function addTusk (newName, newStatus, newPriority) {
list.push({name: newName, status: newStatus, priority: newPriority});
}

function deleteTusk(zeroTusk) {
	const findTusk = list.findIndex(element => element.name === zeroTusk)
list.splice(findTusk, 1)
} 
function changeStatus(zetTusk, newStatus) {
	const b =  list.find(element => element.name === zetTusk)
b.status  = newStatus
}


function showList() {
list.forEach(name => console.log(name))
}	


addTusk( 'play Diablo 4', 'Done',  'high')
deleteTusk('create a post')
changeStatus('test a programm',  'dry')
showList()
