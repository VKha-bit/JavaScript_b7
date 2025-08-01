function congHaiSo() {
  const number1 = document.getElementById("num_1").value * 1;
  const number2 = document.getElementById("num_2").value * 1;
  let result = number1 + number2;

  document.getElementById("divResult").innerHTML = `Tong 2 so la: ${result}`;
}
