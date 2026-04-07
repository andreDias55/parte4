function calcularSoma() {
    let valor1 = document.getElementById("num1").value;
    let valor2 = document.getElementById("num2").value;

    if (valor1 === "" || valor2 === "") {
        alert("Preencha os campos!");
        return;
    }

    let numero1 = Number(valor1);
    let numero2 = Number(valor2);

    let resultado = numero1 + numero2;

    alert("O resultado é: " + resultado);
}