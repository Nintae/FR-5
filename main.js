const taskList = {
  list: {
  'Сделать сальтуху': 'В процессе',
  'Сделать завтрак': 'Готово',
  'Выучить js': 'Предстоит сделать'
  },
  
  add(nameTask, taskProgress){
    this.list[nameTask] = taskProgress;
  },
  delete(nameTask) {
    delete this.list[nameTask];
  },
  show(){
    console.log(this.list);
  },
  changeStatus(nameTask, taskProgress){
    this.list[nameTask] = (taskProgress)
  }
};

taskList.add('Помыть руки', 'В процессе')
taskList.delete('Сделать завтрак')
taskList.changeStatus('Выучить js', 'В процессе')
taskList.show()

console.log(taskList.list);

