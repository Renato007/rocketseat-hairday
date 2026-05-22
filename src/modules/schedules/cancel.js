const periods = document.querySelectorAll(".period")

// GERA EVENTO CLICK PARA CADA LISTA (MANHÃ TARDE E NOITE)
periods.forEach((periods) => {
//CAPTURA O EVENTO DE CLIQUE NA LISTA.
periods.addEventListener("click", (event) =>{
    if(event.target.classList.contains("cancel-icon")){
        //OBTÉM A LI PAI DO ELEMENTO CLICADO
        const item = event.target.closest("li")
        const { id } = item.dataset
        console.log(id);
        
        if(id){
            const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")
            if(isConfirm){
                console.log("removido");
                
            }
        }
        
    };
    
})
})