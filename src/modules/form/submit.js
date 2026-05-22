import dayjs from "dayjs";

import {scheduleNew} from "../../services/schedule-new.js"
import {schedulesDay} from "../schedules/load.js"

const form = document.querySelector("form");
const clientName = document.getElementById("client");
const selectedDate = document.getElementById("date");

//DATE ATUAL PARA FORMATAR O  INPUT
const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

//CARREGA A DATA ATUAL E DEFINIR A DATA MÍNIMA COMO SENDO A DATA ATUAL
selectedDate.value = inputToday;
selectedDate.min = inputToday;

form.onsubmit =  async (event) => {
  // Previne o  comportamento padrão de carregar a página
  event.preventDefault();

  try {
    //RECUPERANDO O NOME DO CLIENTE.
    const name = clientName.value.trim();

    if (!name) {
      return alert("Informe o nome do cliente");
    }

    //RECUPERA O HORÁRIO SELECIONADO.
    const hourSelected = document.querySelector(".hour-selected");

    if (!hourSelected) {
      return "Selecionade a hora ";
    }

    //RECUPERAR SOMEMENTE A HORA
    const [hour] = hourSelected.innerHTML.split(":");

    

    //INSERE A HORA NA DATA
    const when = dayjs(selectedDate.value).add(hour, "hour");
    // console.log(when);
    
    //GERAR UM ID
    const id = new Date().getTime()

    //FAZ O AGENDAMENTO
    await scheduleNew({
        id,
        name,
        when
    });
  
    //RECARREGAR OS AGENDAMENTOS
    await schedulesDay()

    //limpa o input de nome dos clientes
    clientName.value = ""
    
  } catch (error) {
    alert("Não foi possível o agendamento");
    console.log(error);
  }
};
