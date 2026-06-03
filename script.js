let currentInput = "";
let memoryValue = 0;

const screen = document.getElementById('screenDisplay')
const allButton = document.querySelectorAll('.button-row button')

for(let i=0; i<allButton.length; i++){
    allButton[i].addEventListener('click', function(e){
        let pressedText = e.target.innerText;

        if (pressedText === "C") {
            currentInput = "";
            screen.value = "0";
        }

        else if (pressedText === "&#x232B;") {
            currentInput = currentInput.slice(0, -1);
            screen.value = currentInput || "0";
        }

        else if (pressedText === "M+"){
            memoryValue += parseFloat(screen.value || 0);
            currentInput = ""
        }

        else if (pressedText === "M-"){
            memoryValue -= parseFloat(screen.value || 0);
            currentInput = ""
        }

        else if (pressedText === "MC"){
            memoryValue = 0;
            currentInput = ""
            screen.value = "Cleared!";
            setTimeout(function() { screen.value = "0"; }, 700);
        }

        else if (pressedText === "="){
            if (currentInput === "") return;

            try {
                let safeExpression = currentInput.replace(/[^0-9+\-*/.%]/g, '')
                let finalResult = new Function("return " + safeExpression)();

                if (!Number.isInteger(finalResult)) {
                    finalResult = final.toFixed(4);
                }

                screen.value = finalResult;
                currentInput 
            }
        }
    }
}