// Необходимо сделать этот калькулятор рабочим.
// При нажатии на клавиши с цифрами - набор введенных цифр должен быть показан на табло калькулятора.
// При нажатии на знаки операторов (`*`, `/`, `+`, `-`)
// на табло ничего не происходит - программа ожидает ввода второго числа для выполнения операции.
// Если пользователь ввел одно число, выбрал оператор и ввел второе число, то при нажатии как кнопки `=`, 
// так и любого из операторов, в табло должен появиться результат выполнения предыдущего выражения.
// При нажатии клавиш `M+` или `M-` 
// в левой части табло необходимо показать маленькую букву `m` - это означает, 
// что в памяти хранится число. Нажатие на MRC покажет число из памяти на экране.

window.addEventListener("DOMContentLoaded", () => {
    let [...arrBtns] = document.querySelectorAll('input')
    let display = document.querySelector('.display > input')
    let numPattern = /\d/
    let operationPattern = /^[*,/,\-,+]{1}/;
    let memoryPattern = /mrc|m-|m\+/
    let operation;
    let firstNumber;
    let secondNumber;
    let memory = '';
    arrBtns.forEach(el => {
        if (el.value.match(numPattern)) {
            el.addEventListener('click', () => {
                display.value += el.value;
            })
        } else if (el.value.match(operationPattern)) {
            el.addEventListener('click', () => {
                firstNumber = parseFloat(display.value)
                operation = el.value;
                display.value = '';
            })
        } else if (el.value === '=') {
            el.addEventListener('click', () => {
                secondNumber = parseFloat(display.value);
                display.value = calculate(firstNumber, secondNumber, operation)
            })
        } else if (el.value.match(memoryPattern)) {
            switch (el.value) {
                case 'm+':
                    el.addEventListener('click', () => {
                        if (display.value === '') {
                            return;
                        }
                        memory = parseFloat(display.value);
                        document.getElementById('smallM').innerText = 'm'
                    })
                    break;
                case 'm-':
                    el.addEventListener('click', () => { memory = '';  document.getElementById('smallM').innerText = ''})
                    break;
                case 'mrc':
                    el.addEventListener('click', () => { display.value = memory; })
                    break;
            }
        } else if (el.value === 'C') {
            el.addEventListener('click', () => { display.value = '' })
        } else if (el.value === '.') {
            el.addEventListener('click', () => { display.value += '.' })
        }
    });
})

function calculate(num1, num2, op) {
    if (num1 !== undefined || num1 !== null || num1 !== NaN) {
        if (num2 !== '' || num2 !== null) {
            if (op !== '' || op !== null) {
                switch (op) {
                    case '*':
                        return num1 * num2;

                    case '/':
                        return num1 / num2;

                    case '-':
                        return num1 - num2;

                    case '+':
                        return num1 + num2;
                }
            }
        }
    }
}