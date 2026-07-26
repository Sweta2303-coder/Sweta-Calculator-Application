const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("historyList");

let history = [];

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.innerText;

        if (value === "C") {
            display.value = "";
        }

        else if (value === "=") {
            try {
                const expression = display.value;
                const result = eval(expression);

                display.value = result;

                history.unshift(`${expression} = ${result}`);

                if (history.length > 5) {
                    history.pop();
                }

                historyList.innerHTML = "";

                history.forEach(item => {
                    const li = document.createElement("li");
                    li.textContent = item;
                    historyList.appendChild(li);
                });

            } catch {
                display.value = "Error";
            }
        }

        else {
            display.value += value;
        }

    });
});