export class GameEngine {
    static generateTargetNumbers(length = 3) {
        const numbers = Array.from({ length: 10 }, (_, i) => i);
        const result = [];

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            result.push(numbers.splice(randomIndex, 1)[0]);
        }

        // 디버깅을 위한 정답 출력
        console.log(`[DEBUG] Target Numbers: ${result.join('')}`);

        return result;
    }

    static calculateResult(target, input) {
        let strike = 0;
        let ball = 0;

        const inputArr = input.split('').map(Number);

        inputArr.forEach((num, index) => {
            if (num === target[index]) {
                strike++;
            } else if (target.includes(num)) {
                ball++;
            }
        });

        return {
            strike,
            ball,
            out: strike === 0 && ball === 0,
            isWin: strike === target.length
        };
    }
}
