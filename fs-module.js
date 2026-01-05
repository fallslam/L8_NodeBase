const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf8');
}

async function writeFileAsync(filePath, data) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, data, 'utf8', (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

function readFileSync(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}

async function readFileAsync(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) reject(err);
            else resolve(data);
        });
    });
}

function updateFileSync(filePath, newData) {
    fs.writeFileSync(filePath, newData, 'utf8');
}

async function updateFileAsync(filePath, newData) {
    return writeFileAsync(filePath, newData);
}

function clearFileSync(filePath) {
    fs.writeFileSync(filePath, '', 'utf8');
}

async function clearFileAsync(filePath) {
    return writeFileAsync(filePath, '');
}

function cleanFileSync(filePath) {
    let content = readFileSync(filePath);
    content = content.replace(/\d/g, ''); 
    content = content.toLowerCase(); 
    writeFileSync(filePath, content);
    return content;
}

async function cleanFileAsync(filePath) {
    const content = await readFileAsync(filePath);
    let cleaned = content.replace(/\d/g, '').toLowerCase();
    await writeFileAsync(filePath, cleaned);
    return cleaned;
}

function copyFileSync(sourcePath, destPath) {
    const content = readFileSync(sourcePath);
    writeFileSync(destPath, content);
}

async function copyFileAsync(sourcePath, destPath) {
    const content = await readFileAsync(sourcePath);
    await writeFileAsync(destPath, content);
}

function createDirSync(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

async function createDirAsync(dirPath) {
    return new Promise((resolve, reject) => {
        fs.mkdir(dirPath, { recursive: true }, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

function deleteDirSync(dirPath) {
    if (fs.existsSync(dirPath)) {
        fs.rmSync(dirPath, { recursive: true, force: true });
    }
}

async function deleteDirAsync(dirPath) {
    return new Promise((resolve, reject) => {
        if (fs.existsSync(dirPath)) {
            fs.rm(dirPath, { recursive: true, force: true }, (err) => {
                if (err) reject(err);
                else resolve();
            });
        } else {
            resolve();
        }
    });
}

function getAllFilePathsSync(rootPath = '.') {
    const results = [];
    
    function scanDirectory(currentPath) {
        const items = fs.readdirSync(currentPath, { withFileTypes: true });
        
        for (const item of items) {
            const fullPath = path.join(currentPath, item.name);

            if (item.name.startsWith('.') || 
                item.name === 'node_modules' || 
                item.name === '.git') {
                continue;
            }
            
            if (item.isDirectory()) {
                scanDirectory(fullPath);
            } else {
                results.push(fullPath);
            }
        }
    }
    
    scanDirectory(rootPath);
    return results;
}

async function getAllFilePathsAsync(rootPath = '.') {
    const results = [];
    
    async function scanDirectory(currentPath) {
        const items = await fs.promises.readdir(currentPath, { withFileTypes: true });
        
        for (const item of items) {
            const fullPath = path.join(currentPath, item.name);

            if (item.name.startsWith('.') || 
                item.name === 'node_modules' || 
                item.name === '.git') {
                continue;
            }
            
            if (item.isDirectory()) {
                await scanDirectory(fullPath);
            } else {
                results.push(fullPath);
            }
        }
    }
    
    await scanDirectory(rootPath);
    return results;
}

function cleanProjectSync(rootPath = '.') {
    const items = fs.readdirSync(rootPath, { withFileTypes: true });
    
    for (const item of items) {
        const fullPath = path.join(rootPath, item.name);

        if (item.name === 'node_modules' || 
            item.name === '.git' ||
            item.name.startsWith('.env') ||
            item.name === 'package.json' ||
            item.name === 'package-lock.json') {
            continue;
        }
        
        if (item.isDirectory()) {
            deleteDirSync(fullPath);
        } else if (!item.name.startsWith('.')) {
            fs.unlinkSync(fullPath);
        }
    }
}

async function cleanProjectAsync(rootPath = '.') {
    const items = await fs.promises.readdir(rootPath, { withFileTypes: true });
    
    for (const item of items) {
        const fullPath = path.join(rootPath, item.name);

        if (item.name === 'node_modules' || 
            item.name === '.git' ||
            item.name.startsWith('.env') ||
            item.name === 'package.json' ||
            item.name === 'package-lock.json') {
            continue;
        }
        
        if (item.isDirectory()) {
            await deleteDirAsync(fullPath);
        } else if (!item.name.startsWith('.')) {
            await fs.promises.unlink(fullPath);
        }
    }
}

module.exports = {
    writeFileSync,
    readFileSync,
    updateFileSync,
    clearFileSync,
    cleanFileSync,
    copyFileSync,
    createDirSync,
    deleteDirSync,
    getAllFilePathsSync,
    cleanProjectSync,
    writeFileAsync,
    readFileAsync,
    updateFileAsync,
    clearFileAsync,
    cleanFileAsync,
    copyFileAsync,
    createDirAsync,
    deleteDirAsync,
    getAllFilePathsAsync,
    cleanProjectAsync
};