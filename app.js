let displayDestination = document.querySelector("#display"); 

let buttons = document.querySelectorAll("table tr td").forEach(element => {
    element.addEventListener("click", () => {
        if(!("+-*/".includes(displayDestination.textContent[displayDestination.textContent.length - 1]) && "+-*/".includes(element.textContent[element.textContent.length - 1]))){
            if(element.textContent == "=") displayDestination.textContent = eval(displayDestination.textContent);

            else if(element.textContent == "C") displayDestination.textContent == "";
            
            else displayDestination.textContent += element.textContent;
        }
    });
})