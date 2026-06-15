# Programa para contagem de salário
print("===== Programa para contagem de salário =====")

funcionario = str(input("Qual o nome do funcionário? "))
valor_salario = int(input("Qual o salário do funcionário? "))
valor_vendas = int(input("Qual o valor das vendas deste mês? "))
taxas_de_vendas = int(input("Qual o valor da taxa que o funcionário receberá pela venda? "))

taxa = taxas_de_vendas / 100
salario_total = valor_salario + (valor_vendas * taxa)

print("O funcionário {0} irá receber R${1}.".format(funcionario, salario_total))