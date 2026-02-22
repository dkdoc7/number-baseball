export class UIManager {
    constructor(handlers) {
        this.form = document.getElementById('game-form');
        this.input = document.getElementById('number-input');
        this.restartBtn = document.getElementById('restart-btn');

        this.setupEventListeners(handlers);
    }

    setupEventListeners({ onSubmit, onRestart }) {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            onSubmit(this.input.value);
        });

        this.restartBtn.addEventListener('click', () => {
            onRestart();
        });

        // 자동 포커스 및 숫자 입력 제한 (선택사항)
        this.input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 3);
        });
    }

    getInputValue() {
        return this.input.value;
    }
}
