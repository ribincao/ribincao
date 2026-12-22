// Just enough astronomy for the drawings. JPL approximate elements (J2000, valid 1800-2050).
const D = Math.PI / 180, mod = (a, m) => ((a % m) + m) % m;
export const days = date => date.getTime() / 864e5 - 10957.5; // since J2000

const elements = { // a (AU), e, L, dL/century, perihelion
  mercury: [.38710, .20563, 252.2503, 149472.6741, 77.4578],
  venus: [.72334, .00678, 181.9791, 58517.8154, 131.6025],
  earth: [1.0, .01671, 100.4646, 35999.3724, 102.9377],
  mars: [1.52371, .09339, -4.5534, 19140.3027, -23.9436],
};
export const planets = Object.keys(elements);
export const period = p => 36525 * 360 / elements[p][3];

export function position(p, d) {
  const [a, e, L, rate, peri] = elements[p];
  const M = mod(L + rate * d / 36525 - peri, 360) * D;
  let E = M;
  for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), w = peri * D;
  return [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
}

export function sunLongitude(d) {
  const g = (357.529 + .98560028 * d) * D;
  return mod(280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g) - .0057, 360);
}
function moonLongitude(d) {
  const l = 218.316 + 13.176396 * d, M = (134.963 + 13.064993 * d) * D, F = (297.850 + 12.190749 * d) * D, s = (357.529 + .98560028 * d) * D;
  return l + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * F - M) + .658 * Math.sin(2 * F) + .214 * Math.sin(2 * M) - .186 * Math.sin(s);
}
// 0 new, .25 first quarter, .5 full
export const moonPhase = d => mod(moonLongitude(d) - sunLongitude(d), 360) / 360;

const terms = ['Spring equinox', 'Clear and Bright', 'Grain Rain', 'Start of Summer', 'Grain Full', 'Grain in Ear', 'Summer solstice', 'Minor Heat', 'Major Heat', 'Start of Autumn', 'End of Heat', 'White Dew', 'Autumn equinox', 'Cold Dew', 'Frost Descent', 'Start of Winter', 'Minor Snow', 'Major Snow', 'Winter solstice', 'Minor Cold', 'Major Cold', 'Start of Spring', 'Rain Water', 'Awakening of Insects'];
// Next solar term, counted in UTC+8 calendar days as the traditional calendar does.
export function nextTerm(date) {
  const midnight = Math.floor(days(date) + .5 + 8 / 24) - .5 - 8 / 24;
  for (let i = 0; i < 17; i++) {
    const a = Math.floor(sunLongitude(midnight + i) / 15), b = Math.floor(sunLongitude(midnight + i + 1) / 15);
    if (a !== b) return { name: terms[b], in: i };
  }
}
