let i= 1;
let chetChisla = 0;
let neChetChisla=0;

for (i; i<=15; i++) {
    if (i%2 == 0) {
        chetChisla++;
        continue;
    };
    if (i%2 !==0) {
        neChetChisla++
    }

    console.log(i);
    console.log('кол-во четных чисел=' + chetChisla);
    console.log('кол-во нечетных чисел=' + neChetChisla);
};
