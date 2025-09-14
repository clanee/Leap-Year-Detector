const btnInput = document.getElementById("btn");
const txtInput = document.getElementById("txt");
const rslt = document.getElementById("rslt");

btnInput.addEventListener("click", () => {
  let yearNumber = Number(txtInput.value);
  if (yearNumber % 4 >= 2) {
    if (yearNumber === 3) {
      rslt.innerHTML = `${yearNumber + 1} - ближайший високосный год`;
    } else {
      rslt.innerHTML = `${yearNumber + 2} - ближайший висоскосный год`;
    }
  } else {
    if (yearNumber % 4 === 0) {
      rslt.innerHTML = "Этот год високосный";
    } else {
      rslt.innerHTML = `${yearNumber - 1} - ближайший високосный год`;
    }
  }
  txtInput.value = "";
  setTimeout(() => {
    rslt.innerHTML = "";
  }, 3000);
});
