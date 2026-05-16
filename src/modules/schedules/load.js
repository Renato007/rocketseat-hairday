import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { hoursLoad } from "../form/hours-load.js";

// Seleciona o input de data.
const selectedDate = document.getElementById("date");

export async function schedulesDay() {
  // OBTÉM A DATA DO INPUT
  const date = selectedDate.value;

  //BUSCA NA API OS AGENDAMENTOS
  const dailySchedules = await scheduleFetchByDay({date})
  console.log(dailySchedules);
  

  //REDERIZA AS HORAS DISPONÍVEIS.
  hoursLoad({ date });
}
