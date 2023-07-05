const list = {}
let toDo = false
let inProgress = false
let done = false

let addTask = (task) =>  list[task] = '';


let changeStatus = (task, status) => {
    if (task in list) {
        list[task] = status 
    } else {
        console.log('Use addTask')
    }
}

let deleteTask = (task) => delete list[task];

function showList() {

  console.log(`\n To Do: \n`)
    for (let key in list) {
        if (list[key] === 'To Do') {
          console.log(`   ${key}`)
          toDo = true
        } 
    }
    if (toDo === false) console.log(` Nothing`)

  console.log(`\n In progress: \n`)
    for (let key in list) {
        if (list[key] === 'In progress') {
          console.log(`   ${key}`)
          inProgress = true
        }
      }
    if (inProgress === false) console.log(` Nothing`)

  console.log(`\n Done: \n`)    
    for (let key in list) {
        if (list[key] === 'Done') {
          console.log(`   ${key}`)
          done = true
        } 
      }
    if (done === false) console.log(` Nothing`)
}

addTask("create a new practice task")
addTask('make a bed')
addTask('write a post')
addTask('Test on delete')
addTask('Change ToDo on arrow function')

deleteTask('Test on delete')

// changeStatus('make a bed', 'To Do')
changeStatus('write a post', 'In progress')
changeStatus('create a new practice task', 'Done')
changeStatus('Change ToDo on arrow function', 'Done')
 
showList()

