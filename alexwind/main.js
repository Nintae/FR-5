let StringForVertical = 'stradaть';

const VerticalOutput = () => { 

    if(StringForVertical.startsWith('s')) {
        strada = (StringForVertical[0].toUpperCase() + StringForVertical.slice(1, 6))
    }      
    let Strada = strada

    for (let i = 0; i < Strada.length; i++) {
        console.log(Strada[i] + '\n')
    }
}

VerticalOutput()
