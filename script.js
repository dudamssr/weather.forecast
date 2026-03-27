const key = "3de4456f878efc689cc28693d9043c19";


function criarCard(dados) {
    const container = document.querySelector(".container-cards");

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${dados.name}</h3>
        <p>${Math.floor(dados.main.temp)}°C</p>
        <p>${dados.weather[0].description}</p>
        <p>Umidade: ${dados.main.humidity}%</p>
        <img src="https://openweathermap.org/img/wn/${dados.weather[0].icon}.png">
    `;

    container.appendChild(card); 
}


async function buscarCidade(cidade) {
    try {
        const resposta = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`
        );

        const dados = await resposta.json();

        if (dados.cod !== 200) {
            alert("Cidade não encontrada");
            return;
        }

        criarCard(dados);

    } catch (erro) {
        alert("Erro ao buscar cidade");
        console.log(erro);
    }
}


function cliqueinoBotao() {
    const cidade = document.querySelector(".input-cidade").value;
    buscarCidade(cidade);
}


function resetar() {
    document.querySelector(".container-cards").innerHTML = "";
}