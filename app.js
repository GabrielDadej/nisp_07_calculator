let displayDestination = document.querySelector("#display"); 

let buttons = document.querySelectorAll("table tr td").forEach(element => {
    element.addEventListener("click", () => {
        if(element.textContent == "=") displayDestination.textContent = eval(displayDestination.textContent);

        else if(element.textContent == "C") displayDestination.textContent == "";

        else if(element.textContent == "+" || element.textContent == "-" || element.textContent == "*" || element.textContent == "/") displayDestination.textContent += " " + element.textContent + " ";
        
        else displayDestination.textContent += element.textContent;
    });
})