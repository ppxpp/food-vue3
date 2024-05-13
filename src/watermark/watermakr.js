import { Watermark } from 'watermark-js-plus';
import CryptoJS from 'crypto-js';
const c = CryptoJS.DES.decrypt('U2FsdGVkX19Pol+KN1zMUBIIKG4ZtxjWiJV0q5TFNl4jwCwVQYk1jF1/m5kXNgJz', atob('c2crd0owMz4=')).toString(CryptoJS.enc.Utf8);
const watermark = new Watermark({
    content: c,
    width: 200,
    height: 200,
    globalAlpha: 0.05,
});
watermark.create();