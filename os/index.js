const os = require('os');
require('dotenv').config();

function showOSInfo() {
    console.log("=== Информация об операционной системе ===");
    
    const osInfo = {
        "Платформа": os.platform(),
        "Архитектура": os.arch(),
        "Версия ОС": os.version(),
        "Свободная память": `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
        "Общая память": `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
        "Главная директория": os.homedir(),
        "Имя хоста": os.hostname(),
        "Время работы": `${(os.uptime() / 3600).toFixed(2)} часов`,
        "Загрузка CPU": `${(os.loadavg()[0]).toFixed(2)} (1 мин)`
    };
    

    for (const [key, value] of Object.entries(osInfo)) {
        console.log(`${key}: ${value}`);
    }
    
    console.log("\n=== Сетевые интерфейсы ===");
    const networkInterfaces = os.networkInterfaces();
    
    for (const [interfaceName, interfaces] of Object.entries(networkInterfaces)) {
        console.log(`\n${interfaceName}:`);
        interfaces.forEach((iface, index) => {
            console.log(`  ${index + 1}. Адрес: ${iface.address}`);
            console.log(`     Семейство: ${iface.family}`);
            console.log(`     Внутренний: ${iface.internal}`);
            if (iface.netmask) console.log(`     Маска сети: ${iface.netmask}`);
            if (iface.mac) console.log(`     MAC: ${iface.mac}`);
        });
    }
}

function checkMemory() {
    const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
    return freeMemoryGB > 4;
}

function checkAccess() {
    const mode = process.env.MODE || 'user';
    return mode === 'admin';
}

module.exports = {
    showOSInfo,
    checkMemory,
    checkAccess
};