import * as money from './money.js';
import createReceipt, { RECEIPT_WIDTH } from './Receipt.js';

const total = money.addVat(1000);
console.log(createReceipt({ id: 1, total: money.formatKsh(total) }));
console.log('Width:', RECEIPT_WIDTH);
