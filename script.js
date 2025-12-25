const mensagem = document.getElementById("mensagem");
const imagem = document.getElementById("imagem");
const mensagem2 = document.getElementById("mensagem2");
const sim = document.getElementById("sim");
const claro = document.getElementById("claro");

sim.addEventListener("click", () => {
    mensagem.textContent = "Feliz aniversário para o amigo incrível que você é!";
    mensagem2.textContent = "Espero que saiba que sempre pode contar comigo.!";
    imagem.innerHTML = '<img src="sim.png" alt="Imagem do aniversário">';
});

claro.addEventListener("click", () => {
    mensagem.textContent = "Feliz aniversário para o amigo incrível que você é!";
    mensagem2.textContent = "Espero que saiba que sempre pode contar comigo.!";
    imagem.innerHTML = '<img src="claro.png" alt="Imagem do aniversário">';
});

document.getElementById("confetti-button").addEventListener("click", () => {
    // Dispara confetes do centro da tela
    confetti({
        particleCount: 2000, // Quantidade de confetes
        spread: 190,         // Dispersão dos confetes
        origin: { y: 0.89 }  // Origem vertical (0 a 1)
    });
});

// Você também pode fazer o confete disparar automaticamente ao carregar a página:
/*
document.addEventListener("DOMContentLoaded", () => {
    confetti(); 
});
*/