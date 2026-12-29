// Bụp, xe buýt quái vật. Hình tự vẽ. Màu thân đổi bằng biến CSS --skin.
const teeth = (xs, y, h) => xs.map((x) => `<path d="M${x} ${y}l9 ${h} 9 ${-h}z" fill="#f4f0d8"/>`).join('');
const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="#1b1030"/><circle class="bup-glow" cx="${x}" cy="${y}" r="${r}" fill="#e8ff5a"/><ellipse class="bup-pupil" cx="${x}" cy="${y}" rx="${r / 4}" ry="${r * 0.7}" fill="#1b1030"/>`;
const wheel = (x) => `<circle cx="${x}" cy="212" r="27" fill="#120b22"/><circle cx="${x}" cy="212" r="11" fill="#8d7bb5"/>`;

export const BUP = `<svg viewBox="0 0 320 250" aria-hidden="true" focusable="false">
  <path d="M28 70 50 20l24 44M246 64l28-44 20 50" fill="#ff8a3d"/>
  <rect class="bup-skin" x="14" y="40" width="292" height="170" rx="44" stroke="#1b1030" stroke-width="8"/>
  <path d="M34 52h252" stroke="#1b1030" stroke-width="6" stroke-dasharray="26 14" opacity=".45"/>
  ${eye(92, 90, 27)}${eye(226, 86, 33)}
  <g class="bup-mouth">
    <path d="M52 132q108-22 216 0-8 70-108 70T52 132z" fill="#23062e"/>
    <path d="M110 190q50-34 100 0-50 18-100 0z" fill="#b0479a"/>
    ${teeth([66, 94, 122, 150, 178, 206, 234], 124, 24)}
    ${teeth([98, 132, 170, 204], 196, -22)}
  </g>
  <path d="M236 186q4 26-4 34-10-6-4-34z" fill="#7dff8a" class="bup-drool"/>
  ${wheel(70)}${wheel(250)}
</svg>`;

export const candy = (hex) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="M26 50 4 30v40zM74 50l22-20v40z" fill="${hex}" opacity=".75"/>
  <circle cx="50" cy="50" r="28" fill="${hex}" stroke="#fff" stroke-width="6"/>
  <path d="M36 42q8-12 20-9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
</svg>`;
