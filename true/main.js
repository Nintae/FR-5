   const number = [];
     number.splice(0, 0, 1, 2, 3,);

     function addArr(number){
       console.log(`Number is ${number}`)
  };

     addArr(number);

   number.forEach(addArr);

// const arrNumber = [1,2,3];
//   arrNumber.forEach((namber) => {
//       console.log(`Number is ${number}`)
//   }); 


  const annimal = ["cat", "dog", "elephant", "tiger", "lion"];
    const findElement = annimal.find(annimal => annimal.length >= 8);
      console.log(findElement);


  const isNumbers = [1, 11, -2, 3, -10, 4];
    const negativeNumbers = isNumbers.filter(negative => negative < 0);
      console.log(negativeNumbers);


  const isNumbers2 = [1, 11, -2, 3, -10, 4];
    const absoluteValues = isNumbers2.map( (value) => Math.abs(value));
      console.log(absoluteValues);

      
   const isNumbers3 = [1, 11, -2, 3, -10, 4];
     const fromMore = isNumbers3.sort( (a, b) => Math.min(b - a) );
       console.log(fromMore);