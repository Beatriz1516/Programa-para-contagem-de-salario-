programa {
  funcao inicio() {
    escreva("===== Programa de contagem de descovalor das vendas =====\n")

    real valor_salario, valor_vendas, salario_total, taxa_vendas, taxa
    cadeia funcionario

    escreva("Qual o nome do funcionário? ")
    leia (funcionario)
    escreva("Qual o salário fixo dele? ")
    leia(valor_salario)
    escreva("Qual foi o valor de vendas do mês? ")
    leia (valor_vendas)
    escreva("Qual a taxa que esse funcionário irá receber pelas vendas? ")
    leia(taxa_vendas)

    taxa = taxa_vendas / 100
    salario_total = valor_salario + (valor_vendas * taxa)

    escreva("O funcionário "+funcionario+" irá receber neste mês "+ salario_total)
  }
}