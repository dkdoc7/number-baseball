import { GameEngine } from './core/GameEngine';
import { Validator } from './core/Validator';
import { GameState } from './state/GameState';
import { Renderer } from './ui/Renderer';
import { UIManager } from './ui/UIManager';

class App {
  constructor() {
    this.state = new GameState();
    this.renderer = new Renderer();
    this.uiManager = new UIManager({
      onSubmit: (input) => this.handleGuess(input),
      onRestart: () => this.initGame()
    });

    this.initGame();
  }

  initGame() {
    const target = GameEngine.generateTargetNumbers(this.state.config.length);
    this.state.reset(target);
    this.renderer.resetUI();
  }

  handleGuess(input) {
    if (this.state.isGameOver) return;

    // 1. Validate
    const validation = Validator.validate(input, this.state.config.length);
    if (!validation.isValid) {
      this.renderer.updateStatus(validation.message, 'error');
      return;
    }

    // 2. Calculate Result
    const result = GameEngine.calculateResult(this.state.targetNumbers, input);

    // 3. Update State
    const historyEntry = this.state.addHistory(input, result);

    // 4. Render
    this.renderer.renderHistory(this.state.history);
    this.renderer.clearInput();

    if (result.isWin) {
      this.renderer.showWin(this.state.tryCount);
    } else {
      this.renderer.updateStatus('다음 숫자를 입력하세요.', 'info');
    }
  }
}

// Start App
new App();
