function applyFFWPreset() {
  const val = document.getElementById("ffwPreset").value;
  if (val) document.getElementById("ffw").value = val;
}

function applyShotPreset() {
  const val = document.getElementById("shotPreset").value;
  if (val) {
    const [w, h] = val.split(",");
    document.getElementById("shotW").value = w;
    document.getElementById("shotH").value = h;
  }
}

function applySqueezePreset() {
  const val = document.getElementById("squeezePreset").value;
  if (val) document.getElementById("squeeze").value = val;
}

function checkInt(e) {
  const id = e.target.id;
  const check = Number(document.getElementById(id).value);
  document.getElementById(id).className = (Number.isInteger(check) && check > 0) ? "" : "redAlert";
}

function checkMe(e) {
  const id = e.target.id;
  const check = convertComma(document.getElementById(id).value);
  document.getElementById(id).className = (!isNaN(check) && check > 0) ? "" : "redAlert";
}

function convertComma(str) {
  return Number(String(str).replace(",", "."));
}

function checkArray(inputData) {
  return inputData.every(function(val) {
    const n = Number(val);
    return !isNaN(n) && n > 0;
  });
}

function warningSign(bool) {
  document.getElementById("alert").innerHTML = bool
    ? "Something went wrong.<br>Use numbers only!"
    : "";
}

function getData() {
  return [
    Number(document.getElementById("ffw").value),
    convertComma(document.getElementById("finalAR").value),
    convertComma(document.getElementById("squeeze").value),
    Number(document.getElementById("shotW").value),
    Number(document.getElementById("shotH").value),
  ];
}

function saveToURL(ffw, finalAR, squeeze, shotW, shotH) {
  const params = new URLSearchParams({ ffw: ffw, finalAR: finalAR, squeeze: squeeze, shotW: shotW, shotH: shotH });
  history.replaceState(null, "", "?" + params.toString());
}

function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  const fields = [["ffw", "ffw"], ["finalAR", "finalAR"], ["squeeze", "squeeze"], ["shotW", "shotW"], ["shotH", "shotH"]];
  let loaded = 0;
  fields.forEach(function(pair) {
    if (params.has(pair[0])) {
      document.getElementById(pair[1]).value = params.get(pair[0]);
      loaded++;
    }
  });
  if (loaded === 5) calculate();
}

function calculate() {
  const inputData = getData();

  if (checkArray(inputData)) {
    const ffw = inputData[0];
    const finalAR = inputData[1];
    const squeeze = inputData[2];
    const shotW = inputData[3];
    const shotH = inputData[4];

    let tlW = ffw;
    let tlH = Math.round(tlW / finalAR);

    // Round down to nearest multiple of 8 for codec compatibility
    if (tlH % 8 !== 0) {
      for (let i = 1; i < 8; i++) {
        if ((tlH - i) % 8 === 0) {
          tlH -= i;
          break;
        }
      }
    }

    document.getElementById("tlW").value = tlW;
    document.getElementById("tlW").className = "blink";
    document.getElementById("tlH").value = tlH;
    document.getElementById("tlH").className = "blink";

    let horiz = ((ffw / shotW) * 100).toFixed(1);
    let vert = (horiz / squeeze).toFixed(1);

    if (shotH * vert / 100 < tlH) {
      const rescale = tlH / (shotH * vert / 100);
      vert = (vert * rescale).toFixed(1);
      horiz = (vert * squeeze).toFixed(1);
    }

    document.getElementById("horiz").value = horiz;
    document.getElementById("horiz").className = "blink";
    document.getElementById("vert").value = vert;
    document.getElementById("vert").className = "blink";

    draw(shotW, shotH, horiz, vert, tlW, tlH);
    warningSign(false);
    saveToURL(ffw, finalAR, squeeze, shotW, shotH);

    setTimeout(function() {
      ["tlW", "tlH", "horiz", "vert"].forEach(function(id) {
        document.getElementById(id).className = "";
      });
    }, 2500);
  } else {
    warningSign(true);
  }
}

document.addEventListener("keydown", function(e) {
  if (e.key === "Enter") calculate();
});

window.addEventListener("load", loadFromURL);
