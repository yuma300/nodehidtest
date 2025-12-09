//import { devicesAsync } from 'node-hid';
//
//// VID と PID を確認して指定
//const devices = await devicesAsync();
//console.log(devices)

//devices.forEach(element => {
//    console.log(element)
//});

//const device = devices.filter(e => e.productId == 145)[0]


const HID = require('node-hid');

// VID と PID を確認して指定
const device = new HID.HID(65534, 145);

// データ受信イベント
device.on("data", (data) => {
    console.log("Received:", data);
});

// エラー処理
device.on("error", (err) => {
    console.error("Error:", err);
});