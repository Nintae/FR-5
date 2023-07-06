  const task = ["relax", "clean the house", "cook food" , "doTask 25" ,"practice"];
    const deleteTask = task.splice(0 , 1);
    console.log(deleteTask);

    console.log(task);

    task.splice(0 , 0, "feed the cats");
    console.log(task);

    const showTask = task.slice(0,5);
    console.log(showTask);