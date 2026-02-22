export class Validator {
  static isValidLength(input, length = 3) {
    return input.length === length;
  }

  static isUnique(input) {
    const set = new Set(input);
    return set.size === input.length;
  }

  static isNumeric(input) {
    return /^\d+$/.test(input);
  }

  static validate(input, length = 3) {
    if (!this.isNumeric(input)) {
      return { isValid: false, message: '숫자만 입력 가능합니다.' };
    }
    if (!this.isValidLength(input, length)) {
      return { isValid: false, message: `${length}자리 숫자를 입력해주세요.` };
    }
    if (!this.isUnique(input)) {
      return { isValid: false, message: '중복된 숫자가 있습니다.' };
    }
    return { isValid: true };
  }
}
