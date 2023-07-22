

  function countDown(seconds) {

    for(let i = 0; i < 10; i++) {
    console.log(seconds);

    setTimeout(countDown, 1000, --seconds);
    
    };
  };

  let stopCountDown = setTimeout(countDown, 1000, 10)
  clearTimeout(stopCountDown);




  // function sayMyName(){
  //   console.log("Kirill");
  // };

  // setTimeout(sayMyName, 5000);

  // sayMyName();