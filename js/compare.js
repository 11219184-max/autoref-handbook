// Порівняння двох технологій за спільними критеріями
function compare(a, b) {
  const rows = ['sae', 'sensors'].map(key => [key, a[key] ?? 'немає даних', b[key] ?? 'немає даних']);
  return rows;
}
