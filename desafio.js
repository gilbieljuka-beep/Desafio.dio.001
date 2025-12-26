//O desafio e criar uma variavel para armazenar o nome e a quantidade de experiencia (XP) de um herói de jogo e exibir essa informação no console.

// 1. DECLARAÇÃO DOS "INGREDIENTES" (VARIÁVEIS)
// Criamos espaços na memória para guardar os dados do nosso herói.
let nome = "Kratos"; // Tipo String (texto)
let xp = 10001;       // Tipo Number (número inteiro)
let nivel = "";      // Variável vazia que vamos preencher depois

// 2. A ESTRUTURA DE DECISÃO (O "CÉREBRO" DO CÓDIGO)
// O 'if' (se) testa uma condição. Se for verdadeira, ele executa o bloco e ignora o resto.

if (xp < 1000) {
    // Se o XP for menor que 1000, o nível recebe "Ferro"
    nivel = "Ferro";
} 
else if (xp <= 2000) {
    // Se não foi menor que 1000, mas é menor ou igual a 2000...
    nivel = "Bronze";
} 
else if (xp <= 5000) {
    // Se não entrou nos acima, mas é menor ou igual a 5000...
    nivel = "Prata";
} 
else if (xp <= 7000) {
    nivel = "Ouro";
} 
else if (xp <= 8000) {
    nivel = "Platina";
} 
else if (xp <= 9000) {
    nivel = "Ascendente";
} 
else if (xp <= 10000) {
    nivel = "Imortal";
} 
else {
    // O 'else' (senão) é o caso final. Se nenhuma das opções acima serviu
    // (ou seja, se o XP for 10001 ou mais), ele cai aqui.
    nivel = "Radiante";
}

// 3. A SAÍDA (O RESULTADO FINAL)
// Usamos o console.log para exibir a mensagem pronta.
console.log(" O Herói de nome " + nome + " está no nível de " + nivel);