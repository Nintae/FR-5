function showVerticalMessage(str) {
        const firstString = (str[0] === 's') ? console.log(`S`) : console.log(str[0]);
        for (i=1;i<6;i++) {
            console.log(str[i]);
        }
    }

showVerticalMessage('stradadastr');