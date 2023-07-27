//   const BUTTON = document.getElementById('myButton');
   
//   function buttonClickHandler() {
//     alert('Кнопка нажата!');
//   }

  // BUTTON.addEventListener('click', buttonClickHandler);

  

  let timer;
  let i = 0;
  document.getElementById('myButton').addEventListener('click', function () {

  if (timer){
    timer = clearInterval(timer);
  }else 
    timer = setInterval( () => {
      console.log(i++);
  
  } ,1000);
});


 