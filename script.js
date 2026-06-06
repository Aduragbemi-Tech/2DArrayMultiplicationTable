let twoDArr = [
    [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
    [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
];

for (let i = 0; i < twoDArr[0].length; i++) {
    let table = ""
    let currMul = "";
    let currCol;
    let currRow = twoDArr[0][i];
    for (let j = 0; j < twoDArr[1].length; j++) {
        currCol = twoDArr[1][j];
        currMul += `${currRow} x ${currCol} = ${currRow * currCol}\t`;
    }

    console.log(currMul);

}