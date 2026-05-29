//Exercício 7: autenticacao_composta.js O que fazer: Defina três constantes de
//validação: temSenha como true, temBiometria como false e isModoSeguro como
//false. Armazene em uma constante a expressão lógica unificada que valida se o
//usuário possui senha OU possui biometria, combinada com a negação do modo
//seguro. Imprima o resultado booleano final. Comando para rodar: node
//    ./autenticacao_composta.js Resultado esperado no terminal: true

const temSenha = true
const temBiometria = false
const isModoSeguro = false

const resultado = (temSenha == true || temBiometria == true && !isModoSeguro)
console.log(resultado)
