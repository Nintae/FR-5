let showVertircalMessage = (message) => {
    if (message.length > 7) {
        message = message.slice(0,7);
    }

    if (message[0] === 's') {
        message = message[0].toUpperCase() + message.slice(1);
    }

    for (let letter of message) {
        console.log(letter);
    }
}

showVertircalMessage('sgogoFightThepower');

