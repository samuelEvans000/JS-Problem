function solution(D) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const values = Array(7).fill(null);

  const getWeekdayIndex = (dateStr) => {
    const date = new Date(dateStr);
    const day = date.getUTCDay(); 
    return day === 0 ? 6 : day - 1; 
  };

  for (const [date, val] of Object.entries(D)) {
    const idx = getWeekdayIndex(date);
    values[idx] = (values[idx] ?? 0) + val;
  }

  const knownIndices = values
    .map((v, i) => (v !== null ? i : null))
    .filter((i) => i !== null);

  if (knownIndices.length === 0)
    return Object.fromEntries(days.map((d) => [d, 0]));

  for (let i = 0; i < knownIndices.length; i++) {
    const startIdx = knownIndices[i];
    const endIdx = knownIndices[(i + 1) % knownIndices.length];
    const startVal = values[startIdx];
    const endVal = values[endIdx];

    let gap = (endIdx - startIdx + 7) % 7;

    for (let j = 1; j < gap; j++) {
      const idx = (startIdx + j) % 7;
      const t = j / gap;
      values[idx] = startVal + (endVal - startVal) * t;
    }
  }


  const result = {};
  for (let i = 0; i < 7; i++) result[days[i]] = Math.round(values[i]);
  return result;
}

// Test Case 1
const D = {
  '2020-01-01': 6,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
};
console.log(solution(D));


// Test Case 2
const D1 = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};
console.log(solution(D1));

