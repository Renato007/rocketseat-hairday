import dayjs from "dayjs";
import { hoursClick } from "./hours-click.js";

import { openingHours } from "../../utils/opening-hours.js";

const hours = document.getElementById("hours");

export function hoursLoad({ date, dailySchedules }) {
  // limpa a lista de horários.
  hours.innerHTML = "";

  // Obtém a lista de todos os horários ocupados
  const unavaibleHours = dailySchedules.map((schedule) =>
    dayjs(schedule.when).format("HH:mm"),
  );
  

  const opening = openingHours.map((hour) => {
    //Recupera somente a hora.
    const [scheduleHour] = hour.split(":");

    // Adiciona a hora na date e verificar se está no passado.
    const isHourPast = dayjs(date).add(scheduleHour, "hour").isBefore(dayjs());
    
    const available = !unavaibleHours.includes(hour) && !isHourPast    
    
    return {
      hour,
      available,
    };
  });
  //RENDERIZA OS HORÁRIOS.
  opening.forEach(({ hour, available }) => {
    const li = document.createElement("li");

    li.classList.add("hour");
    li.classList.add(available ? "hour-available" : "hour-unavailable");

    li.textContent = hour;

    //verificar se tem um cabeçalho Manhã, tarde ou noite
    if (hour === "9:00") {
      hourHeaderAdd("Manhã");
    } else if (hour === "13:00") {
      hourHeaderAdd("Tarde");
    } else if (hour === "18:00") {
      hourHeaderAdd("Noite");
    }

    hours.appendChild(li);
  });

  //ADICIONA O EVENTO DE CLIQUE NOS HORÁRIOS DISPONIBLES
  hoursClick();
}
function hourHeaderAdd(title) {
  const header = document.createElement("li");
  header.classList.add("hour-period");
  header.textContent = title;

  hours.append(header);
}
