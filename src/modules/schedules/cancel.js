import {schedulesDay} from "./load.js"
import {scheduleCancel} from "../../services/schedule-cancel.js"

const periods = document.querySelectorAll(".period")

// GERA EVENTO CLICK PARA CADA LISTA (MANHÃ TARDE E NOITE)
periods.forEach((periods) => {
//CAPTURA O EVENTO DE CLIQUE NA LISTA.
periods.addEventListener("click", async (event) =>{
    if(event.target.classList.contains("cancel-icon")){
        //OBTÉM A LI PAI DO ELEMENTO CLICADO
        const item = event.target.closest("li")

        //PEGA O ID
        const { id } = item.dataset

        //CONFIRMA QUE O ID FOI SELECIONADO        
        if(id){
            const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")
            if(isConfirm){
                // FAZ A REQUISIÇÃO NA API PARA CANCELAR
                await scheduleCancel({id})

                //RECARREGA OS AGENDAMENTOS
                schedulesDay()
                
            }
        }
        
    };
    
})
})