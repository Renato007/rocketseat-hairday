export function hoursClick() {
  const hours = document.querySelectorAll(".hour-available");
  // console.log(hours);
  

  hours.forEach((available) => {
    available.addEventListener("click", (selected) => {
      //REMOVENDO A CLASSE HOUR-SELECTED DE TODAS AS LI NÃO SELECIONADAS
      hours.forEach((hour) => {
        hour.classList.remove("hour-selected");
      });

      //ADICIONA A CLASSE NA LI CLICADA
      selected.target.classList.add("hour-selected");
    });
  });
}
