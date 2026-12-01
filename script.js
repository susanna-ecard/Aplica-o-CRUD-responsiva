
// Localizando os elementos do HTML
const campoTarefa = document.getElementById("tarefa");
const botaoAdicionar = document.getElementById("adicionar");
const listaTarefas = document.getElementById("lista-tarefas");

//Futuro back-end
//Aqui será realizada uma requisição GET para buscar as  tarefas armazenadas no banco de dados.

// Add uma tarefa
function adicionarTarefa() {
    const textoTarefa = campoTarefa.value;

    if(textoTarefa ===""){
        alert("Digite uma tarefa!")
    } else {

        // Criando nova tarefa

        const novaTarefa = document.createElement("li");

        //Futuro back-end
        //Aqui será realizada uma requisição POST para enviar a nova atrefa ao servidor e ssalvar no bancop de dados.

        //Criando texto tarefa
        const texto = document.createElement("span");
        texto.textContent = textoTarefa;
        texto.classList.add("texto-tarefa");

        // Botão de concluir 
        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent ="✓";
        botaoConcluir.classList.add("btn-concluir");

        
        // Evento para concluir a tarefa
        botaoConcluir.addEventListener("click", function(event) {
            event.stopPropagation();
            texto.classList.toggle("concluida");
        });

    
        // Botão de editar

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";

        // Evento editar tarefa
        botaoEditar.addEventListener("click", function(event){
             event.stopPropagation();

            const novoTexto = prompt("Digite a nova tarefa:", texto.textContent);

            if (novoTexto !== null && novoTexto.trim() !== "") {
                texto.textContent = novoTexto.trim();

                //Futuro back-end
                //Aqui será realizada uam requisição PUT para atualozar a tarefa no banco de dados.

            } else if (novoTexto !== null) {
                alert("Digite uma tarefa válida!");
            }
        });

        //Criando botao de remover
        const botaoRemover = document.createElement("button");
        botaoRemover.textContent ="Remover";
        botaoRemover.classList.add("btn-remover");


         // Evento para remover a tarefa
        botaoRemover.addEventListener("click", function(event) {
            event.stopPropagation();

            //Futuro back-end
            // Aqui será realizada uma requisição DELETE para excluir a tarefa no banco de dados.

            novaTarefa.remove();
        });

        // Adicionando o botão à tarefa
        novaTarefa.appendChild(texto);
        novaTarefa.appendChild(botaoConcluir);
        novaTarefa.appendChild(botaoEditar);
        novaTarefa.appendChild(botaoRemover);

        // Adicionando a tarefa à lista
        listaTarefas.appendChild(novaTarefa);

        // Limpando o campo de digitação
        campoTarefa.value = "";
    }
}

//Click no botão add

botaoAdicionar.addEventListener("click", adicionarTarefa);

// Adicionar tarefa ao pressionar Enter
campoTarefa.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});