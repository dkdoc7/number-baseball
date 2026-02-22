export class GameState {
    constructor() {
        this.targetNumbers = [];
        this.history = [];
        this.isGameOver = false;
        this.tryCount = 0;
        this.config = {
            length: 3
        };
    }

    reset(targetNumbers) {
        this.targetNumbers = targetNumbers;
        this.history = [];
        this.isGameOver = false;
        this.tryCount = 0;
    }

    addHistory(input, result) {
        this.tryCount++;
        const entry = {
            round: this.tryCount,
            input,
            result
        };
        this.history.unshift(entry); // 최신것이 위로 오게
        if (result.isWin) {
            this.isGameOver = true;
        }
        return entry;
    }
}
