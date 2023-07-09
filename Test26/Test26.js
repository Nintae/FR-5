const list = [ 
	{name: 'create a post', status: 'In progress', priority: 'low'}, 
  {name: 'test', status: 'Done', priority: 'high'} ,
  {name: 'test a programm', status: 'In progress', priority: 'low'}
];

const tasks = list.push({name: 'play Diablo 4', status: 'Done', priority: 'hight'});
const first = list.shift({name: 'create a post', status: 'In progress', priority: 'low'});

const play1 = ['Drink vodka -'];
const play2 = [' Win dotka'];
const play = play1.concat(play2);

const tasks2 = list.push(play)

list.forEach(function(item, index, array) {
    console.log(item, index);
  });



