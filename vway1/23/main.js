function showVerticalMessage(str) {
    
    if (str.at(0) === 's') {
        console.log(str.at(0).toUpperCase());
    }
    else {
        console.log(str.at(0));
    }
    for (let key of str.slice(1, 7)) {
        console.log(key);
    }
};


showVerticalMessage('strada');