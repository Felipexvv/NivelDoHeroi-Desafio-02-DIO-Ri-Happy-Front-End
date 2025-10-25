const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(pergunta) {
    return new Promise((resolve) => {
        rl.question(pergunta, (resposta) => resolve(resposta));
    });
}

async function main() {
    let nome = await perguntar('Digite o seu volgo Oh grande heroi: ');
    let xp = await perguntar('Digite sua pontuação de caçada oh grande heroi[ 1 / 15.000 ]: ');
    let rank = '';
    let complemento = '';

    let xpNumb = parseInt(xp);
    console.log(`ola, ${nome}`);

    if (xpNumb > 15000) {
        rank = 'Além'
        complemento = ' Um ser que não é desse mundo UM DEUS'
    } else if (xpNumb > 10001) {
        rank = 'Radiante';
        complemento = ' Uma lenda viva, cujo brilho inspira reinos inteiros. Sua força transcende o plano mortal';
    } else if (xpNumb > 9001) {
        rank = 'Imortal';
        complemento = ' Um herói entre lendas. Seu nome ecoa pelos séculos e seu poder desafia o tempo.';
    } else if (xpNumb > 8001) {
        rank = 'Ascendente';
        complemento = ' Um herói entre reinos, prestes a romper as barreiras da mortalidade. Sua presença muda o destino.';
    } else if (xpNumb > 7001) {
        rank = 'Platina';
        complemento = ' Guardião do reino. Seu nome é conhecido em tavernas, templos e campos de batalha.';
    } else if (xpNumb > 5001) {
        rank = 'Ouro';
        complemento = ' Um herói de alto nível, respeitado pelos guerreiros e temido pelos inimigos.';
    } else if (xpNumb > 2001) {
        rank = 'Prata';
        complemento = ' A jornada segue firme. Suas vitórias moldam a lenda que ainda está por vir.';
    } else if (xpNumb > 1001) {
        rank = 'Bronze';
        complemento = ' O herói em aperfeiçoamento, aprendendo a dominar suas habilidades e o próprio destino.';
    } else {
        rank = 'Ferro';
        complemento = ' O início de uma jornada heroica. Cada passo dado forja a base de uma grande lenda.';
    }



    console.log(`Heroi ${nome} seu RANK é: ${rank} | ${complemento}`)
    rl.close();
}
main();
/* rl.question('Digite seu nome: ', (respotaNome) => {
    rl.question('Digite seu XP coletado ate agora: ', (respotaXP) => {
        nome = respotaNome;
        xp = respotaXP;
        rl.close();    
    }); 
}); */

