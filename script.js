document.getElementById("calcBtn").addEventListener("click", () => {
  const vInput = document.getElementById("v");
  const iInput = document.getElementById("i");
  const rInput = document.getElementById("r");
  const out = document.getElementById("ohmResult");

  const v = vInput.value === "" ? null : parseFloat(vInput.value);
  const i = iInput.value === "" ? null : parseFloat(iInput.value);
  const r = rInput.value === "" ? null : parseFloat(rInput.value);

  const filled = [v, i, r].filter((x) => x !== null && !Number.isNaN(x)).length;
  if (filled !== 2) {
    out.textContent = "Enter any two values and leave the third empty.";
    return;
  }

  if (v === null) {
    const calcV = i * r;
    out.textContent = `Voltage (V) = ${calcV.toPrecision(4)} V | Power = ${(calcV * i).toPrecision(4)} W`;
  } else if (i === null) {
    if (r === 0) return (out.textContent = "Resistance cannot be 0.");
    const calcI = v / r;
    out.textContent = `Current (I) = ${calcI.toPrecision(4)} A | Power = ${(v * calcI).toPrecision(4)} W`;
  } else {
    if (i === 0) return (out.textContent = "Current cannot be 0.");
    const calcR = v / i;
    out.textContent = `Resistance (R) = ${calcR.toPrecision(4)} Ω | Power = ${(v * i).toPrecision(4)} W`;
  }
});

document.getElementById("convBtn").addEventListener("click", () => {
  const val = parseFloat(document.getElementById("unitVal").value);
  const from = parseFloat(document.getElementById("fromPrefix").value);
  const to = parseFloat(document.getElementById("toPrefix").value);
  const out = document.getElementById("convResult");

  if (Number.isNaN(val)) {
    out.textContent = "Please enter a valid number.";
    return;
  }
  const result = (val * from) / to;
  out.textContent = `Result: ${result.toPrecision(6)}`;
});