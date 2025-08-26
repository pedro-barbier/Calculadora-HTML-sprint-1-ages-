const displayresult = document.getElementById('displayresult'); // Valor referente ao visor principal da calculadora
const displaycalc = document.getElementById('displaycalc'); // Valor refetente ao visor superior da calculadora
var checker = true // Verificador para caso o visor principal não tenha um valor atríbuido (0)
var tempow = false

function keyboardInput() {
    window.addEventListener("keydown",function(event){keyDown(event.key)})
}

function keyDown(input) {
    if ("*/+-1234567890".includes(input)) appendToDisplay(input)
    else if (input == "Enter") calculateResult()
    else if (input == "Backspace") deleteLast()
    else if (input == "Delete") clearDisplay()
}

/** 
 * função que atribui um número ou operador aos displays da calculadora.
 * o visor principal sempre permanecerá com apenas o último valor numérico do cálculo,
 * enquanto o visor secundário (superior) apresentará o restante da equação.
*/
function appendToDisplay(input) {
    if (displayresult.value == "Erro") clearDisplay()

    if ("*/+-".includes(input)){
        if (displaycalc.value.includes("=")) displaycalc.value = ""
        displaycalc.value += displayresult.value + " " + input + " "
        
        checker = true

    } else {
        if (checker){
            if (!".sqrtln%pow".includes(input) || tempow == true) {
                displayresult.value = ""
                checker = false
            }
        }
        if (input == "."){
            if (!displayresult.value.endsWith("."))
                displayresult.value += input;
        } else if (input == ")") {
            if (displaycalc.value.indexOf("(") > -1) displayresult.value += ")"
            else {
                displayresult.value = "0"
                checker = true
            }
        } else if (input == "%") {
            displayresult.value += "/100"
        } else if (input == "sqrt") {
            if (displayresult.value) displayresult.value = "Math.sqrt("+displayresult.value+")"
        } else if (input == "log") {
            if (displayresult.value) displayresult.value = "Math.log10("+displayresult.value+")" 
        
            
        } else {
            if (tempow) {
                displayresult.value += input+")"
                tempow = false;
            }
            if (input == "pow") {
                displayresult.value = "Math.pow("+displayresult.value+","
                tempow = true
            }
            
            if (displayresult.value == "" || displayresult.value.charAt(displayresult.value.length - 1).match( /[0-9]/ ) != null) displayresult.value += input 
        }
    }



    if (displayresult.value == "8008135"){
        window.location.replace("https://youtu.be/xvFZjo5PgG0?si=JT-VVhohQS7JKti5")
    }
}

/**
 * função de limpeza de ambos visores. (ativado pelo botão 'C')
 */
function clearDisplay() {
    displayresult.value = "0"; checker = true;
    displaycalc.value = "";
}

/**
 * função de limpeza do visor principal. (ativado pelo botão 'CE')
 */
function deleteResult() {
    displayresult.value = "0"; checker = true;
    if (displaycalc.value.includes("=")) displaycalc.value = ""
}

/**
 * função que remove o último número adicionado ao visor principal. (ativado pelo botão backspace)
 * no caso de houver qualquer letra do alfabeto, sejá ela minuscula ou maiuscula, a função limpa completamente ambos visores.
 */
function deleteLast() {
    if (/[a-z]/i.test(displayresult.value)) clearDisplay()
    displayresult.value = displayresult.value.slice(0, -1);
    if (!displayresult.value) displayresult.value = "0"; checker = true;
}

/**
 * função que realiza o cálculo da equação entrada na calculadora. (ativado pelo botão equals)
 */
function calculateResult() {
    try {
        if (displaycalc.value.includes("=")) {
            displaycalc.value = displayresult.value
        } else displaycalc.value += displayresult.value
        displayresult.value = eval(displaycalc.value);
        displaycalc.value += " ="
        checker = true
    } catch (error) {
        displayresult.value = "Erro";
        displaycalc.value = "";
    }
}