let bruteForce = null;

document.getElementById('start-btn').addEventListener('click', () => {
    const target = document.getElementById('target-url').value.trim();
    const user = document.getElementById('username').value.trim();
    const words = document.getElementById('wordlist').value.split('\n').filter(w => w.trim());
    const delay = parseInt(document.getElementById('delay').value) || 5;

    if (bruteForce) bruteForce.stop();

    bruteForce = new SmartBrute(target, user, words, delay, log);
    bruteForce.start();
});

document.getElementById('stop-btn').addEventListener('click', () => {
    if (bruteForce) bruteForce.stop();
});

function log(msg) {
    const logEl = document.getElementById('log');
    const time = new Date().toLocaleTimeString();
    logEl.innerHTML += `<div>[${time}] ${msg}</div>`;
    logEl.scrollTop = logEl.scrollHeight;
}

log('👻 Ghost Brute جاهز. افتح نافذة منبثقة للهدف.');