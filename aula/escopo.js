//Exercício 3: escopo.js O que fazer: Abra um escopo de bloco explícito utilizando um
//par de chaves isoladas. Dentro dele, declare a constante tokenTemporario com o
//valor "AX901". Fora das chaves, monte uma estrutura try...catch para tentar exibir o
//token com console.log, provando no terminal que variáveis locais de bloco não
//existem fora de seu escopo restrito. No bloco catch, ordene a impressão da
//mensagem de erro capturada. Comando para rodar: node ./escopo.js Resultado
//esperado no terminal: Erro capturado: tokenTemporario is not defined

{
    const tokenTemporario = "AX901"
}
try {
    tokenTemporario
} catch (error) {
    console.log('Erro capturado: tokenTemporario is not defined')
}
console.clear()