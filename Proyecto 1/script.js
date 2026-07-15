/**
 * ESTRUCTURA POO: Una clase por cada operación (Requisito del proyecto)
 */

class Addition {
    execute(a, b) { return a + b; }
}

class Subtraction {
    execute(a, b) { return a - b; }
}

class Multiplication {
    execute(a, b) { return a * b; }
}

class Division {
    execute(a, b) {
        if (b === 0) throw new Error("Error: Div/0");
        return a / b;
    }
}

class Power2 {
    execute(a) { return Math.pow(a, 2); }
}

class Power3 {
    execute(a) { return Math.pow(a, 3); }
}

class SquareRoot {
    execute(a) {
        if (a < 0) throw new Error("Error: Raíz Neg.");
        return Math.sqrt(a);
    }
}

class Factorial {
    execute(n) {
        if (n < 0) throw new Error("Error: n!");
        if (!Number.isInteger(n)) throw new Error("n debe ser entero");
        if (n > 170) throw new Error("Número muy grande");
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    }
}

class Fibonacci {
    execute(n) {
        if (n < 0) throw new Error("Error: Fib(-n)");
        if (!Number.isInteger(n)) throw new Error("n debe ser entero");
        if (n > 78) throw new Error("Límite Fibonacci");
        if (n === 0) return 0;
        if (n === 1) return 1;
        let a = 0, b = 1, temp;
        for (let i = 2; i <= n; i++) {
            temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }
}

/**
 * CLASE PRINCIPAL: Controla la interfaz y gestiona las operaciones
 */
class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;

        // Mapeo de operaciones a sus respectivas clases
        this.operations = {
            '+': new Addition(),
            '-': new Subtraction(),
            '*': new Multiplication(),
            '/': new Division(),
            'x²': new Power2(),
            'x³': new Power3(),
            '√': new SquareRoot(),
            'n!': new Factorial(),
            'Fib': new Fibonacci()
        };

        this.clear();
    }

    // Limpiar pantalla (AC)
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    // Borrar último dígito (DEL)
    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') this.currentOperand = '0';
        this.updateDisplay();
    }

    // Agregar número a la pantalla
    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
        this.updateDisplay();
    }

    // Seleccionar operación básica (+, -, *, /)
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    // Calcular resultado de operación básica
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        try {
            computation = this.operations[this.operation].execute(prev, current);
            this.currentOperand = computation.toString();
            this.operation = undefined;
            this.previousOperand = '';
        } catch (error) {
            alert(error.message);
            this.clear();
        }
        this.updateDisplay();
    }

    // Calcular operaciones especiales (una sola entrada)
    computeSpecial(type) {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;

        try {
            const result = this.operations[type].execute(current);
            // Mostrar qué se calculó en la parte superior
            this.previousOperand = `${type}(${current})`;
            this.currentOperand = result.toString();
            this.updateDisplay();
            // Limpiar el historial después de mostrar el resultado especial
            this.previousOperand = '';
        } catch (error) {
            alert(error.message);
            this.clear();
        }
    }

    // Actualizar los elementos visuales del HTML
    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand;
        if (this.operation != null) {
            this.previousOperandElement.innerText = `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = this.previousOperand;
        }
    }
}

/**
 * INICIALIZACIÓN: Conecta el código con los elementos del DOM
 */
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);
