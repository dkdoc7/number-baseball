export class Renderer {
    constructor() {
        this.historyList = document.getElementById('history-list');
        this.statusMessage = document.getElementById('status-message');
        this.inputField = document.getElementById('number-input');
        this.gameContainer = document.querySelector('.game-container');
    }

    renderHistory(history) {
        this.historyList.innerHTML = history.map(item => `
      <div class="history-item ${item.result.isWin ? 'win' : ''} animate-in">
        <span class="round">#${item.round}</span>
        <span class="input-val">${item.input}</span>
        <span class="result-val">
          ${item.result.strike > 0 ? `<span class="strike">${item.result.strike}S</span>` : ''}
          ${item.result.ball > 0 ? `<span class="ball">${item.result.ball}B</span>` : ''}
          ${item.result.out ? `<span class="out">OUT</span>` : ''}
        </span>
      </div>
    `).join('');
    }

    updateStatus(message, type = 'info') {
        this.statusMessage.textContent = message;
        this.statusMessage.className = `status-message ${type}`;

        if (type === 'error') {
            this.inputField.classList.add('shake');
            setTimeout(() => this.inputField.classList.remove('shake'), 400);
        }
    }

    clearInput() {
        this.inputField.value = '';
        this.inputField.focus();
    }

    showWin(tryCount) {
        this.updateStatus(`축하합니다! ${tryCount}회 만에 맞히셨습니다.`, 'success');
        this.gameContainer.classList.add('finished');
    }

    resetUI() {
        this.historyList.innerHTML = '';
        this.updateStatus('숫자를 입력하고 시작하세요!');
        this.gameContainer.classList.remove('finished');
        this.clearInput();
    }
}
