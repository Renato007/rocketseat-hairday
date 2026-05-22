import dayjs from "dayjs";
import { apiConfig } from "./api-config";

export async function scheduleFetchByDay({ date }) {
  try {
    //FAZ A REQUISIÇÃO
    const response = await fetch(`${apiConfig.baseURL}/schedules`);

    //Converte para JSON
    const data = await response.json();

    //FILTRA OS AGENDAMENTOS PELO DIA SELECIONADO
    const dailaySchedules = data.filter((schedule) =>
      dayjs(date).isSame(schedule.when, "day"),
    );

    // console.log(dailaySchedules); 
    
    return dailaySchedules

  } catch (error) {
    console.log(error);
    alert("Não foi possível buscar os agendamentos do dia selecionado.");
  }
}
