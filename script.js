let inputVal = "";

function press(value) {
    inputVal += value;
    document.getElementById("input-display").innerText = inputVal;
}

function calculate() {
    try {
        let result = eval(inputVal);
        document.getElementById("output-display").innerText = result;
    } catch (error) {
        document.getElementById("output-display").innerText = "Error";
    }
}

function clearDisplay() {
    inputVal = "";
    document.getElementById("input-display").innerText = "";
    document.getElementById("output-display").innerText = "";
}
