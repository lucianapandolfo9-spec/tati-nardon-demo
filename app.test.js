const assert = require('node:assert');
const { indicar, PLANOS, zap, pedido } = require('./app.js');
for (const onde of ['online', 'presencial', 'tanto'])
  for (const apoio of ['perto', 'grupo', 'sozinho']) assert(PLANOS[indicar({ onde, apoio })], `sem plano: ${onde}/${apoio}`);
assert.equal(indicar({ onde: 'presencial', apoio: 'sozinho' }), 'presencial');
assert.equal(indicar({ onde: 'online', apoio: 'grupo' }), 'grupo');
const url = zap(pedido({ nome: 'A & B', empresa: 'X', equipe: 'Até 20', temas: '', whatsapp: '1' }));
assert(url.startsWith('https://wa.me/5519982007670?text=') && url.includes('A%20%26%20B') && !url.includes('Temas'));
console.log('ok');
