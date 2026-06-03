let currentInput = "";
let memoryValue = 0;

const screen = document.getElementById('screenDisplay');
const allButton = document.querySelectorAll('.button-row button');

for(let i=0; i<allButton.length; i++){
    allButton[i].addEventListener('click', function(e){
        let pressedText = e.target.innerText;

        if (pressedText === "C") {
            currentInput = "";
            screen.value = "0";
        }

        else if (pressedText === "⌫") {
            currentInput = currentInput.slice(0, -1);
            screen.value = currentInput || "0";
        }

        else if (pressedText === "M+"){
            memoryValue += parseFloat(screen.value || 0);
            currentInput = "";
        }

        else if (pressedText === "M-"){
            memoryValue -= parseFloat(screen.value || 0);
            currentInput = "";
        }

        else if (pressedText === "MC"){
            memoryValue = 0;
            currentInput = "";
            screen.value = "Cleared!";
            setTimeout(function() { screen.value = "0"; }, 700);
        }

        else if (pressedText === "="){
            if (currentInput === "") return;

            try {
                let safeExpression = currentInput.replace(/[^0-9+\-*/.%]/g, '');
                let finalResult = new Function("return " + safeExpression)();

                if (!Number.isInteger(finalResult)) {
                    finalResult = finalResult.toFixed(4);
                }

                screen.value = finalResult;
                currentInput = finalResult.toString();
            }
            catch (err) {
                screen.value = "Oops!";
                currentInput = "";               
            }
        }

        else {
            currentInput = currentInput + pressedText;
            screen.value = currentInput;
        }
    });
}

document.addEventListener('keydown', function(event){
    let allowed = "0123456789+-*/.%";
    if (allowed.indexOf(event.key) !== -1){
        currentInput += event.key;
        screen.value = currentInput;
    }

    if (event.key === "Enter"){
        if (currentInput !== "") {
            try{
                let safeExpression = currentInput.replace(/[^0-9+\-*/.%]/g, '');
                let finalResult = new Function("return " + safeExpression)();
                screen.value = finalResult;
                currentInput = finalResult.toString();
            }

            catch(e){
                screen.value = "Oops!";
                currentInput = "";
            }
        }
    }

    if (event.key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        screen.value = currentInput || "0";
    }

    if (event.key === "Escape") {
        currentInput = "";
        screen.value = "0";
    }
})