const formLogin = document.getElementById('formLogin');

formLogin.addEventListener('submit', async (event) => {

    event.preventDefault();

    const LOGIN = document.getElementById('login').value;
    const SENHA = document.getElementById('senha').value;

    const resposta = await fetch("/api/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(login, senha)
    });
  
    const dados = await resposta.json();

    const mensagem = document.getElementById('mensagem');

    if (!resposta.ok) {
        mensagem.textContent = dados.mensagem;
        return;
    }

    localStorage.setItem("token", dados.token)

    mensagem.textContent = 'Login realizado com sucesso!';
});