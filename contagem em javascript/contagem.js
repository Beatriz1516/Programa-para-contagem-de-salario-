function calcularSalario() {
    // Captura os valores dos inputs
    const funcionario = document.getElementById('funcionario').value;
    const valorSalario = parseFloat(document.getElementById('valor_salario').value);
    const valorVendas = parseFloat(document.getElementById('valor_vendas').value);
    const taxasDeVendas = parseFloat(document.getElementById('taxas_de_vendas').value);
    
    // Validação simples para garantir que os campos foram preenchidos
    if (!funcionario || isNaN(valorSalario) || isNaN(valorVendas) || isNaN(taxasDeVendas)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }
    
    // Executa a lógica idêntica ao código Python
    const taxa = taxasDeVendas / 100;
    const salarioTotal = valorSalario + (valorVendas * taxa);
    
    // Formata o valor para a moeda local (Real)
    const salarioFormatado = salarioTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    
    // Exibe o resultado na tela
    const divResultado = document.getElementById('resultado');
    divResultado.innerHTML = `O funcionário <strong>${funcionario}</strong> irá receber <strong>${salarioFormatado}</strong>.`;
    divResultado.style.display = 'block';
}