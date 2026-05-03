import { hoursLoad } from "../form/hours-load.js";

// Seleciona o input de data.
const selectedDate = document.getElementById("date");

export function schedulesDay() {
  // OBTÉM A DATA DO INPUT
    const date = selectedDate.value

  //REDERIZA AS HORAS DISPONÍVEIS.
  hoursLoad({date});
}
