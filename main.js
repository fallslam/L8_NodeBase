require('dotenv').config();

console.log("=== Информация из .env файла ===");

const envInfo = {
    "Имя": process.env.FIRST_NAME,
    "Фамилия": process.env.LAST_NAME,
    "Номер группы": process.env.GROUP_NUMBER,
    "Номер по списку": process.env.LIST_NUMBER,
    "Режим доступа": process.env.MODE
};

for (const [key, value] of Object.entries(envInfo)) {
    console.log(`${key}: ${value}`);
}

console.log("\n=== Текущий режим работы ===");
const mode = process.env.NODE_ENV || 'development';
console.log("Режим:", mode);
console.log("MODE из файла окружения:", process.env.MODE || 'не установлен');

const osModule = require('./os/index.js');

console.log("\n=== Работа с модулем OS ===");
osModule.showOSInfo();

const hasEnoughMemory = osModule.checkMemory();
console.log(`\nПамяти больше 4GB: ${hasEnoughMemory}`);

console.log("\n=== Проверка доступа ===");
if (osModule.checkAccess()) {
    console.log("Доступ разрешен. Повторный вывод информации об ОС:");
    osModule.showOSInfo();
} else {
    console.log("Доступ запрещен. Необходимы права администратора.");
}

console.log("\n=== Шифрование паролей с bcrypt ===");
const bcrypt = require('bcrypt');

async function encryptPasswords() {
    const passwords = [
        'password1', 'password2', 'password3', 'password4', 'password5',
        'password6', 'password7', 'password8', 'password9', 'password10',
        'password11', 'password12', 'password13'
    ];

    const encryptionTimes = [];
    
    for (let i = 0; i < passwords.length; i++) {
        const startTime = Date.now();
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(passwords[i], saltRounds);
        const endTime = Date.now();
        const timeTaken = endTime - startTime;
        encryptionTimes.push(timeTaken);
        
        console.log(`Пароль ${i + 1}: Зашифрован за ${timeTaken}ms`);
    }
    
    return encryptionTimes;
}

encryptPasswords().then((times) => {
    console.log("\n=== Анализ времени шифрования ===");
    
    const stats = {
        "Всего паролей": times.length,
        "Минимальное время": `${Math.min(...times)}ms`,
        "Максимальное время": `${Math.max(...times)}ms`,
        "Среднее время": `${(times.reduce((a, b) => a + b, 0) / times.length).toFixed(2)}ms`,
        "Общее время": `${times.reduce((a, b) => a + b, 0)}ms`
    };

    for (const [key, value] of Object.entries(stats)) {
        console.log(`${key}: ${value}`);
    }
    
    console.log("\nПочему выдались такие значения:");
    console.log("1. Каждый пароль шифруется с уникальной солью (salt)");
    console.log("2. Bcrypt использует адаптивную функцию хеширования");
    console.log("3. Время зависит от загрузки процессора в момент шифрования");
    console.log("4. Разная длина паролей влияет на время обработки");
});