// Navegación por tabs
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar la aplicación
    initTabs();
    initXOR();
    initHashing();
    initAsymmetric();
    
    // Mostrar el primer tab por defecto
    showTab('simetrica');
});

function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            showTab(tabName);
            
            // Actualizar estado activo de los botones
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function showTab(tabName) {
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    const activeTab = document.getElementById(tabName);
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// ===== CRIPTOGRAFÍA SIMÉTRICA - XOR =====
function initXOR() {
    const encryptBtn = document.getElementById('xor-encrypt');
    const decryptBtn = document.getElementById('xor-decrypt');
    const textInput = document.getElementById('xor-text');
    const keyInput = document.getElementById('xor-key');
    
    // Mostrar texto original al cargar
    document.getElementById('original-text').textContent = textInput.value;
    document.getElementById('original-binary').textContent = textToBinary(textInput.value);
    
    // Mostrar clave en binario al cargar
    document.getElementById('key-binary').textContent = charToBinary(keyInput.value);
    
    encryptBtn.addEventListener('click', () => {
        const text = textInput.value;
        const key = keyInput.value;
        
        if (!text || !key) {
            alert('Por favor, ingresa tanto el texto como la clave');
            return;
        }
        
        const encrypted = xorEncrypt(text, key);
        document.getElementById('encrypted-text').textContent = encrypted;
        document.getElementById('encrypted-binary').textContent = hexToBinary(encrypted);
        document.getElementById('decrypted-text').textContent = '';
    });
    
    decryptBtn.addEventListener('click', () => {
        const encrypted = document.getElementById('encrypted-text').textContent;
        const key = keyInput.value;
        
        if (!encrypted || !key) {
            alert('Por favor, encripta primero un texto y asegúrate de tener la clave');
            return;
        }
        
        const decrypted = xorDecrypt(encrypted, key);
        document.getElementById('decrypted-text').textContent = decrypted;
        document.getElementById('decrypted-binary').textContent = textToBinary(decrypted);
    });
    
    // Actualizar texto original cuando cambie el input
    textInput.addEventListener('input', () => {
        document.getElementById('original-text').textContent = textInput.value;
        document.getElementById('original-binary').textContent = textToBinary(textInput.value);
    });
    
    // Actualizar clave en binario cuando cambie
    keyInput.addEventListener('input', () => {
        document.getElementById('key-binary').textContent = charToBinary(keyInput.value);
    });
}

function xorEncrypt(text, key) {
    const keyChar = key.charCodeAt(0);
    let result = '';
    
    for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        const encrypted = charCode ^ keyChar;
        result += encrypted.toString(16).padStart(2, '0');
    }
    
    return result;
}

function xorDecrypt(hexString, key) {
    const keyChar = key.charCodeAt(0);
    let result = '';
    
    for (let i = 0; i < hexString.length; i += 2) {
        const hex = hexString.substr(i, 2);
        const encrypted = parseInt(hex, 16);
        const decrypted = encrypted ^ keyChar;
        result += String.fromCharCode(decrypted);
    }
    
    return result;
}

// Función auxiliar para convertir texto a representación binaria
function textToBinary(text) {
    let binary = '';
    for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        const charBinary = charCode.toString(2).padStart(8, '0');
        binary += charBinary + ' ';
    }
    return binary.trim();
}

// Función auxiliar para convertir hex a representación binaria
function hexToBinary(hexString) {
    let binary = '';
    for (let i = 0; i < hexString.length; i += 2) {
        const hex = hexString.substr(i, 2);
        const decimal = parseInt(hex, 16);
        const charBinary = decimal.toString(2).padStart(8, '0');
        binary += charBinary + ' ';
    }
    return binary.trim();
}

// Función auxiliar para convertir un carácter a representación binaria
function charToBinary(char) {
    if (!char) return '';
    const charCode = char.charCodeAt(0);
    return charCode.toString(2).padStart(8, '0');
}

// ===== HASHING =====
let storedPasswordHashHex = '';

function initHashing() {
    const storeBtn = document.getElementById('btn-store');
    const verifyBtn = document.getElementById('btn-verify');
    const pwdStoreInput = document.getElementById('pwd-store');
    const pwdVerifyInput = document.getElementById('pwd-verify');
    const sha1StoredEl = document.getElementById('sha1-stored');
    const verifyResultEl = document.getElementById('verify-result');

    if (!storeBtn || !verifyBtn) {
        return;
    }

    storeBtn.addEventListener('click', async () => {
        const password = pwdStoreInput.value;
        if (!password) {
            alert('Ingresa un password para guardar');
            return;
        }
        const hashHex = await sha1Hex(password);
        storedPasswordHashHex = hashHex;
        sha1StoredEl.textContent = hashHex;
        verifyResultEl.textContent = '';
    });

    verifyBtn.addEventListener('click', async () => {
        if (!storedPasswordHashHex) {
            alert('Primero guarda un password (se almacenará su hash).');
            return;
        }
        const password = pwdVerifyInput.value;
        const hashHex = await sha1Hex(password || '');
        const ok = constantTimeEqual(hashHex, storedPasswordHashHex);
        verifyResultEl.textContent = ok ? '✓ Password correcto' : '✗ Password incorrecto';
    });
}

async function sha1Hex(text) {
    try {
        if (window.crypto && window.crypto.subtle) {
            const enc = new TextEncoder();
            const data = enc.encode(text);
            const digest = await window.crypto.subtle.digest('SHA-1', data);
            return bufferToHex(digest);
        }
    } catch (err) {
        // Fallback a simulación educativa
    }
    // Fallback educativo: no criptográficamente seguro
    const simulated = simulateSHA1(text);
    return (simulated || '').padStart(40, '0');
}

function bufferToHex(buffer) {
    const bytes = new Uint8Array(buffer);
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
        hex += bytes[i].toString(16).padStart(2, '0');
    }
    return hex;
}

function constantTimeEqual(a, b) {
    const len = Math.max(a.length, b.length);
    let diff = a.length ^ b.length;
    for (let i = 0; i < len; i++) {
        const ca = a.charCodeAt(i) || 0;
        const cb = b.charCodeAt(i) || 0;
        diff |= (ca ^ cb);
    }
    return diff === 0;
}

// Funciones hash simuladas (para demostración educativa)
function simulateMD5(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        hash = ((hash << 5) - hash + char) & 0xffffffff;
    }
    return hash.toString(16).padStart(32, '0');
}

function simulateSHA1(text) {
    let hash = 0x67452301;
    for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        hash = ((hash << 7) + hash + char) & 0xffffffff;
    }
    return hash.toString(16).padStart(40, '0');
}

function simulateSHA256(text) {
    let hash = 0x6a09e667;
    for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        hash = ((hash << 11) + hash + char) & 0xffffffff;
    }
    return hash.toString(16).padStart(64, '0');
}

// ===== CRIPTOGRAFÍA ASIMÉTRICA =====
function initAsymmetric() {
    // Generar par de claves al inicializar
    generateKeyPair();
    
    // Verificar que las claves se generaron correctamente
    console.log('Claves generadas:', { publicKey, privateKey });
    
    // Verificar que e * d ≡ 1 (mod φ)
    const phi = (101 - 1) * (103 - 1);
    const verification = (publicKey.e * privateKey.d) % phi;
    console.log('Verificación: e * d mod phi =', verification, '(debería ser 1)');
    
    // Prueba simple de firma/verificación
    const testText = "test";
    const testHash = 116; // hash simple de "test"
    const testSignature = Math.pow(testHash, privateKey.d) % privateKey.n;
    const testVerified = Math.pow(testSignature, publicKey.e) % publicKey.n;
    console.log('Prueba simple:', { testText, testHash, testSignature, testVerified, coincide: testHash === testVerified });
    
    // Escenario 1: Encriptación de datos
    const asymEncryptBtn = document.getElementById('asym-encrypt');
    const asymDecryptBtn = document.getElementById('asym-decrypt');
    
    asymEncryptBtn.addEventListener('click', () => {
        const text = document.getElementById('asym-text').value;
        if (!text) {
            alert('Por favor, ingresa un mensaje para encriptar');
            return;
        }
        
        const encrypted = asymmetricEncrypt(text);
        document.getElementById('asym-encrypted').textContent = encrypted;
        document.getElementById('asym-decrypted').textContent = '';
    });
    
    asymDecryptBtn.addEventListener('click', () => {
        const encrypted = document.getElementById('asym-encrypted').textContent;
        if (!encrypted) {
            alert('Por favor, encripta primero un mensaje');
            return;
        }
        
        const decrypted = asymmetricDecrypt(encrypted);
        document.getElementById('asym-decrypted').textContent = decrypted;
    });
    
    // Escenario 2: Firma digital
    const signBtn = document.getElementById('sign-document');
    const verifyBtn = document.getElementById('verify-signature');
    
    signBtn.addEventListener('click', () => {
        const text = document.getElementById('sign-text').value;
        if (!text) {
            alert('Por favor, ingresa un texto para firmar');
            return;
        }
        
        const signature = createDigitalSignature(text);
        document.getElementById('digital-signature').textContent = signature;
        document.getElementById('verification-result').textContent = '';
    });
    
    verifyBtn.addEventListener('click', () => {
        const text = document.getElementById('sign-text').value;
        // Leer la firma desde el campo editable
        let signature = document.getElementById('digital-signature').textContent;
        // Normalizar: dejar solo hex (0-9a-f), quitar espacios/nuevas líneas, pasar a minúsculas
        signature = (signature || '').toString().replace(/[^0-9a-fA-F]/g, '').toLowerCase();
        document.getElementById('digital-signature').textContent = signature;
        
        if (!text || !signature) {
            alert('Por favor, firma primero un documento');
            return;
        }
        
        const isValid = verifyDigitalSignature(text, signature);
        const result = isValid ? '✓ Firma válida - El documento no ha sido alterado' : '✗ Firma inválida - El documento ha sido modificado';
        document.getElementById('verification-result').textContent = result;
        
        // Debug: mostrar información adicional para fines educativos
        console.log('Texto a verificar:', text);
        console.log('Firma:', signature);
        console.log('Verificación exitosa:', isValid);
    });
}

// Generar par de claves RSA simulado
let publicKey, privateKey;

function generateKeyPair() {
    // Simulación de generación de claves RSA
    // En la práctica, esto sería mucho más complejo
    const p = 101; // Número primo más grande
    const q = 103; // Número primo más grande
    const n = p * q; // Módulo
    const phi = (p - 1) * (q - 1); // Función totient de Euler
    const e = 65537; // Exponente público estándar (debe ser coprimo con phi)
    const d = modInverse(e, phi); // Exponente privado
    
    publicKey = { n, e };
    privateKey = { n, d };
    
    // Mostrar las claves con formato más realista
    const publicKeyFormatted = formatPublicKey(n, e);
    const privateKeyFormatted = formatPrivateKey(n, d);
    
    document.getElementById('public-key').textContent = publicKeyFormatted;
    document.getElementById('private-key').textContent = privateKeyFormatted;
}

// Función para formatear clave pública de manera más realista
function formatPublicKey(n, e) {
    const nHex = n.toString(16).padStart(8, '0');
    const eHex = e.toString(16).padStart(4, '0');
    return `MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA${nHex}${eHex}`;
}

// Función para formatear clave privada de manera más realista
function formatPrivateKey(n, d) {
    const nHex = n.toString(16).padStart(8, '0');
    const dHex = d.toString(16).padStart(8, '0');
    return `MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC${nHex}${dHex}`;
}

// Función auxiliar para calcular el inverso modular
function modInverse(a, m) {
    for (let x = 1; x < m; x++) {
        if (((a % m) * (x % m)) % m === 1) {
            return x;
        }
    }
    return 1;
}

// Encriptación asimétrica (simulada)
function asymmetricEncrypt(text) {
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        // Simulación de encriptación RSA: c = m^e mod n
        let encrypted = 1;
        for (let j = 0; j < publicKey.e; j++) {
            encrypted = (encrypted * charCode) % publicKey.n;
        }
        result += encrypted.toString(16).padStart(4, '0') + ' ';
    }
    return result.trim();
}

// Desencriptación asimétrica (simulada)
function asymmetricDecrypt(encryptedText) {
    const encryptedChars = encryptedText.split(' ');
    let result = '';
    
    for (let i = 0; i < encryptedChars.length; i++) {
        const encrypted = parseInt(encryptedChars[i], 16);
        // Simulación de desencriptación RSA: m = c^d mod n
        let decrypted = 1;
        for (let j = 0; j < privateKey.d; j++) {
            decrypted = (decrypted * encrypted) % privateKey.n;
        }
        result += String.fromCharCode(decrypted);
    }
    
    return result;
}

// Crear firma digital
function createDigitalSignature(text) {
    // Calcular hash simple del texto
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        hash = ((hash << 5) - hash + char) & 0xffffffff;
    }
    
    // Asegurar que el hash sea menor que n
    hash = hash % privateKey.n;
    
    // Firmar el hash con la clave privada: signature = hash^d mod n
    let signature = 1;
    for (let j = 0; j < privateKey.d; j++) {
        signature = (signature * hash) % privateKey.n;
    }
    
    console.log('Texto firmado:', text);
    console.log('Hash calculado:', hash);
    console.log('Firma generada:', signature);
    
    return signature.toString(16).padStart(8, '0');
}

// Verificar firma digital
function verifyDigitalSignature(text, signature) {
    // Calcular el hash del texto a verificar
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        hash = ((hash << 5) - hash + char) & 0xffffffff;
    }
    
    // Asegurar que el hash sea menor que n
    hash = hash % publicKey.n;
    
    // Verificar con la clave pública: verified = signature^e mod n
    const signatureNum = parseInt(signature, 16);
    let verified = 1;
    
    for (let j = 0; j < publicKey.e; j++) {
        verified = (verified * signatureNum) % publicKey.n;
    }
    
    // Debug para fines educativos
    console.log('Texto a verificar:', text);
    console.log('Hash del texto:', hash);
    console.log('Firma decodificada:', signatureNum);
    console.log('Hash verificado:', verified);
    console.log('¿Coinciden?', verified === hash);
    console.log('n (módulo):', publicKey.n);
    console.log('e (exponente público):', publicKey.e);
    console.log('d (exponente privado):', privateKey.d);
    
    return verified === hash;
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos de la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    if (type === 'success') {
        notification.style.background = '#48bb78';
    } else if (type === 'error') {
        notification.style.background = '#f56565';
    } else {
        notification.style.background = '#4299e1';
    }
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Agregar estilos CSS para las notificaciones
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(notificationStyles);
