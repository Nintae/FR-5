
   let collectionDom = document.body.childNodes;

    collectionDom  = Array.from(document.body.childNodes);

    collectionDom.forEach(element => {
      console.log(element);
    });



    const BODY = document.body;
    const FIRST_CHILD_ELEMENT = BODY.childNodes;
    FIRST_CHILD_ELEMENT.forEach( (element)=> {
        console.log(element.firstChild);
    });

   const MY_PARAGRAPH_ELEMENT = document.getElementById( 'myParagraph' );
      console.log( MY_PARAGRAPH_ELEMENT );

   
   const LAST_ELEMENT = document.querySelectorAll( 'div > p:last-child' );
         LAST_ELEMENT.forEach( (element) => {
          console.log(element.innerHTML);
        });
      