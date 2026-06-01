window.addEventListener("load", function() {

  const WIDTH = 500;
  const HEIGHT = 300;

  const canvas = document.getElementById("AR");
  const ctx = canvas.getContext("2d");
  const img = document.getElementById("strips");

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  function square(valueW, valueH, w, h, order) {
    const offsetW = (canvas.width - 6 - w) / 2;
    const offsetH = (canvas.height - h) / 2;

    let txt, fontside, fontcolor;

    if (order === 1) {
      txt = "SHOT: " + valueW + "x" + valueH + "px";
      fontside = 10;
      fontcolor = "black";
      ctx.drawImage(img, offsetW, offsetH);
      ctx.clearRect(offsetW, offsetH + h, WIDTH, HEIGHT);
      ctx.clearRect(offsetW + w, offsetH, WIDTH, HEIGHT);
    } else {
      txt = "TARGET: " + valueW + "x" + valueH + "px";
      ctx.fillStyle = "#222629";
      fontside = -5;
      fontcolor = "white";
      ctx.strokeStyle = fontcolor;
      ctx.lineWidth = 3;
      ctx.strokeRect(offsetW, offsetH, w, h);
      ctx.fillRect(offsetW, offsetH, w, h);
    }

    ctx.fillStyle = fontcolor;
    ctx.font = "10px Verdana";
    const txtOffset = ctx.measureText(txt).width + 5;
    ctx.fillText(txt, offsetW + w - txtOffset, offsetH + h + fontside);
  }

  window.draw = function(shotW, shotH, horiz, vert, tlW, tlH) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fsW = 2 * Math.round((shotW * horiz / 100) / 2);
    const fsH = 2 * Math.round((shotH * vert / 100) / 2);

    const resize = fsW / 480;
    const sizes = [fsW, fsH, tlW, tlH].map(function(s) { return Math.round(s / resize); });

    square(fsW, fsH, sizes[0], sizes[1], 1);
    square(tlW, tlH, sizes[2], sizes[3], 2);

    const discard = 100 - Math.round((tlW * tlH) / (fsW * fsH) * 100);
    ctx.fillStyle = "#fff";
    ctx.font = "14px Verdana";
    const txt = "Discarded Footage Area: " + discard + "%";
    const txtOffset = ctx.measureText(txt).width;
    ctx.fillText(txt, (canvas.width / 2) - (txtOffset / 2), canvas.height / 2);
  };

  draw(3840, 2160, 100, 100, 3840, 2160);

});
