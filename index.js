function domath(opertor) {
    //1.Boxes se number uthaye
    let num1 = Number(document.getElementsById("n1").value)
    let num2 = Number(document.getElementsById("n2").value)
    let result;
    //2. airthmatic opperator ka istemal
    if (operator === '+') {
        result = num1 + num2;
        console.log("result:" + num1 + "+" + num2 + "=" + result);
    }
    else if (operator === '-') {
        result = num1 - num2;
        console.log("result:" + num1 + "-" + num2 + "=" + result);
      
    }
    else if (operator === '*') {
        result = num1 * num2;
        console.log("result:" + num1 + "*" + num2 + "=" + result);
    }
    else if (operator === '/') {
        result = num1 / num2;
        console.log("result:" + num1 + "/" + num2 + "=" + result)
}
}