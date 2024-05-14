import { Watermark } from 'watermark-js-plus';
import CryptoJS from 'crypto-js';
const c = CryptoJS.DES.decrypt('U2FsdGVkX1+XqH7XyJJf4KjS5BLSCV+NR0sNEEtaW5ZhM66nBR5TZ0eprJV7MzEZ', atob('c2crd0owMz4=')).toString(CryptoJS.enc.Utf8);
const watermark = new Watermark({
  content: c,
  width: 200,
  height: 200,
  globalAlpha: 0.05,
});
watermark.create();



