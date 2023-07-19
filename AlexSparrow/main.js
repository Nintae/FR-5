function sayMyName() {
    myName = 'Alex';
    return console.log(myName);
}

function sayHello() {
    return console.log('Hello,')
}

setTimeout(sayMyName, 1000);
sayHello()