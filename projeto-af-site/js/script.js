/*
AF - Avaliação Final - Linguagens de Programação
Tema do Projeto: LevelUp - Portal de Jogos
Aluno 1: Pedro Perassi Menck - RA: 251947
Aluno 2: Gabriel Henrique de Souza - RA: 252251
Professor: Abimael de Oliveira
Data de entrega: 07/06
*/


// js principal 

document.addEventListener("DOMContentLoaded", function() {
    
    // logica do botao voltar ao topo
    var btnTopo = document.getElementById("btnTopo");

    window.addEventListener("scroll", function() {
        if (window.scrollY > 400) {
            btnTopo.style.display = "block";
        } else {
            btnTopo.style.display = "none";
        }
    });

    // clica e sobe
    btnTopo.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // manipulação do DOM no formulário de contato
    var form = document.getElementById("formContato");
    
    if(form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault(); // nao deixa recarregar a pagina
            // console.log("teste form");

            let nome = document.getElementById("nome").value;
            let email = document.getElementById("email").value;
            
            // simula envio
            if(nome != "" && email != "") {
                document.getElementById("msgAlerta").classList.remove("d-none");
                form.reset(); // limpa os campos dps de enviar
                
                // esconde o alerta dps de 5 segundos
                setTimeout(function() {
                    document.getElementById("msgAlerta").classList.add("d-none");
                }, 5000);
            }
        });
    }

});