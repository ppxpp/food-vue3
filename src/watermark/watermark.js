import { Watermark } from 'watermark-js-plus';
import CryptoJS from 'crypto-js';
const c = CryptoJS.DES.decrypt('U2FsdGVkX19TWiCzrzLYQOD/NcpVlNkrpsUuTZQSm5O05zVRis7j/u0cY8B+EkdfK7qUnI7xhQ4=', atob('c2crd0owMz4=')).toString(CryptoJS.enc.Utf8);
const watermark = new Watermark({
  content: c,
  width: 200,
  height: 200,
  globalAlpha: 0.05,
});
watermark.create();



