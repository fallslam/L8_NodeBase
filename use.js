const { loadData } = require('./data-loader.js');
const { sortStringsIgnoreSpaces } = require('./string-sort.js');
const fsModule = require('./fs-module.js');

async function main() {
    console.log("=== Использование кастомных модулей ===");
 
    console.log("\n1. Загрузка пользователей с JSONPlaceholder...");
    const usersData = await loadData('https://jsonplaceholder.typicode.com/users');
    
    if (usersData.error) {
        console.error("Ошибка при загрузке:", usersData.error);
        return;
    }
    
    console.log(`Загружено пользователей: ${usersData.data.length}`);
  
    console.log("\n2. Сортировка пользователей по именам...");
    const userNames = usersData.data.map(user => user.name);
    const sortedNames = sortStringsIgnoreSpaces(userNames);
    
    console.log("Первые 5 отсортированных имен:");
    sortedNames.slice(0, 5).forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });
    
    console.log("\n3. Создание структуры папок и файлов...");

    const usersDir = './users';
    await fsModule.createDirAsync(usersDir);
    console.log(`Создана папка: ${usersDir}`);

    const namesContent = sortedNames.join('\n');
    const emailsContent = usersData.data
        .map(user => user.email)
        .join('\n');

    const namesFilePath = `${usersDir}/names.txt`;
    const emailsFilePath = `${usersDir}/emails.txt`;
    
    await fsModule.writeFileAsync(namesFilePath, namesContent);
    await fsModule.writeFileAsync(emailsFilePath, emailsContent);
    
    console.log(`Создан файл: ${namesFilePath}`);
    console.log(`Создан файл: ${emailsFilePath}`);
    

    console.log("\n4. Проверка созданных файлов...");
    const allFiles = await fsModule.getAllFilePathsAsync();
    console.log("Все файлы в проекте:");
    allFiles.forEach(file => console.log(`  - ${file}`));
    
    console.log("\n=== Задание выполнено успешно! ===");
}

main().catch(console.error);