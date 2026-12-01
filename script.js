const flags = [
    'artefact{H1_i5_m4_g0d}',
    'artefact{l0v3_m4_k1n9}',
    'artefact{D1e_f07_k1n9}'
]
function checkFlag() {
        const userFlag = input.value.trim()
        if (flags.includes(userFlag)){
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

button.addEventListener('click', checkFlag);
input.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        checkFlag();
    }
});
closeBtn.addEventListener('click', function() {
    alarm.style.display = 'block';
});

flagElement.textContent = 'Привет, я не понимаю что просиходит, я хотел просто сделать сайт откуда тут это чучело, он удаляет то что я не прячу, но мне удалось сделать систему которая прямо в лицо ему тычет на то что он не долядел, он злиться но вроде бы слабеет. Вот тебе artefact{l0v3_m4_k1n9}'