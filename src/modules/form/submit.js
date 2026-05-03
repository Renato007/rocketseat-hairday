import dayjs from "dayjs";

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")

//DATE ATUAL PARA FORMATAR O  INPUT
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

//CARREGA A DATA ATUAL E DEFINIR A DATA MÍNIMA COMO SENDO A DATA ATUAL
selectedDate.value = inputToday
selectedDate.min = inputToday

form.onsubmit = (event)=>{
    // Previne o  comportamento padrão de carregar a página
    event.preventDefault()

    console.log("Enviado");
    
}