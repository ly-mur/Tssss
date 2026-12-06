const flags = [
    '551fc65a0cde5acfc271674c5a7e97ba64c0b980274d9880030c717e6a55c386',
    '91ccf2810cffa9f05f2e55743d70b6d0ab3ff334be47c6da4bbceef69beee5b9',
    'a830ecc7468d67d849de2311f171aba9ee556e48cbec16a45be0392d56a912a9',
    '8ff6fc8c5ffe508a5756e9e3230139a077974ab0622f6f01a497d4e0d6e89932'
]
async function checkFlag() {
        const userFlag = new TextEncoder().encode(input.value.trim())
        const buffer = await crypto.subtle.digest('SHA-256', userFlag);
        const hashArray = Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0')).join('');  
        if (flags.includes(hashArray)){
            result.textContent = 'Артефакт найден...Кажется он слабеет...'
            result.style.color = "green"
        } else{
            result.textContent = 'ЧТО ТЫ НАДЕЛАЛ ОН ЖЕ УСЛЫШАЛ ТЕБЯ'
            result.style.color = "red"
        }}
const input = document.getElementById('flag-input');
const button = document.getElementById('check-btn');
const result = document.getElementById('result-message');
const flagElement = document.getElementById("invisible");
const closeBtn = document.getElementById('close-btn');
const alarm = document.getElementById('alarm');
if (button){
    button.addEventListener('click', checkFlag);
    input.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            checkFlag();
        }
    });}
if (closeBtn){
    closeBtn.addEventListener('click', function() {
        alarm.style.display = 'block';
    })};

flagElement.textContent = 'Привет, я не понимаю что просиходит, я хотел просто сделать сайт откуда тут это чучело, он удаляет то что я не прячу, но мне удалось сделать систему которая прямо в лицо ему тычет на то что он не долядел, он злиться но вроде бы слабеет. Вот тебе artefact{l0v3_m4_k1n9}'