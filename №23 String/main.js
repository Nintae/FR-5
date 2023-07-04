function showVerticalMessage(str) {
        let str2 = (str[0] === 's') ? "S" + str.slice(1, str.length) : str;
        let length2 = (str.length > 7) ? 7 : str.length;

        for(let i = 0; i < length2; i++) {
            console.log(str2[i])
        }
    
    }

showVerticalMessage("stradann")
console.log("\n")
showVerticalMessage("tra")

