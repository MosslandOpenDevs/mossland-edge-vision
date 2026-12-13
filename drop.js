async function showDrop() {
  const output = document.querySelector('#dropValue');
  try {
    const response = await fetch('drop-trace.json');
    if (!response.ok) throw new Error();
    const {samples, contact} = await response.json();
    const slider = document.querySelector('#dropSeek');
    const plot = document.querySelector('#dropPlot');
    const draw = plot.getContext('2d');
    const x = time => 24 + time/2*(plot.width-48);
    const y = height => plot.height-16-height/.6*(plot.height-32);
    const line = (points, color) => {
      draw.strokeStyle = color;
      draw.lineWidth = 3;
      draw.beginPath();
      points.forEach(([px,py], i) => i ? draw.lineTo(px,py) : draw.moveTo(px,py));
      draw.stroke();
    };
    slider.oninput = () => {
      const time = Number(slider.value);
      const [, height] = samples.reduce((best, point) =>
        Math.abs(point[0]-time)<Math.abs(best[0]-time) ? point : best);
      draw.clearRect(0,0,plot.width,plot.height);
      line([[x(0),y(.1)],[x(2),y(.1)]], '#345467');
      line(samples.map(([t,z]) => [x(t),y(z)]), '#41e1cc');
      line([[x(contact),10],[x(contact),plot.height-10]], '#ffb454');
      line([[x(time),10],[x(time),plot.height-10]], '#ecf7f7');
      output.value = `${time.toFixed(3)}초 · 중심 ${height.toFixed(3)}m · 첫 접촉 ${contact.toFixed(3)}초`;
    };
    slider.oninput();
  } catch {
    output.value = '궤적을 읽으려면 로컬 HTTP 서버에서 열어주세요.';
  }
}
showDrop();
