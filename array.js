class MyClass {
  #value;
  constructor() {
    this.length = 0;
  }

  getLength() {
    return this.length;
  }
}

class MyArray extends MyClass {
  #value;
  constructor(...elements) {
    super();
    this.length = 0;
    this.#value = {};
    for (let i = 0; i < elements.length; i++) {
      this.myPush(elements[i]);
    }
  }

  getValue() {
    return Object.values(this.#value);
  }

  myAt(index) {
    if (index >= this.length || index < -this.length) {
      return undefined;
    }
    if (index < 0) {
      return this.#value[this.length + index];
    }
    return this.#value[index];
  }

  myPush(element) {
    this.#value[this.length] = element;
    this.length++;
    return this.length;
  }

  myPop() {
    if (this.length === 0) return undefined;
    const lastItem = this.#value[this.length - 1];
    delete this.#value[this.length - 1];
    this.length--;
    return lastItem;
  }

  myShift() {
    if (this.length === 0) return undefined;
    const firstItem = this.#value[0];
    for (let i = 0; i < this.length - 1; i++) {
      this.#value[i] = this.#value[i + 1];
    }
    delete this.#value[this.length - 1];
    this.length--;
    return firstItem;
  }

  myUnshift(element) {
    for (let i = this.length; i > 0; i--) {
      this.#value[i] = this.#value[i - 1];
    }
    this.#value[0] = element;
    this.length++;
    return this.length;
  }

  myIncludes(element) {
    for (let i = 0; i < this.length; i++) {
      if (this.#value[i] === element) {
        return true;
      }
    }
    return false;
  }

  myIndexOf(element) {
    for (let i = 0; i < this.length; i++) {
      if (this.#value[i] === element) {
        return i;
      }
    }
    return -1;
  }

  myLastIndexOf(element) {
    for (let i = this.length - 1; i >= 0; i--) {
      if (this.#value[i] === element) {
        return i;
      }
    }
    return -1;
  }

  myFind(callback) {
    for (let i = 0; i < this.length; i++) {
      if (callback(this.#value[i], i, this)) {
        return this.#value[i];
      }
    }
    return undefined;
  }

  myFindIndex(callback) {
    for (let i = 0; i < this.length; i++) {
      if (callback(this.#value[i], i, this)) {
        return i;
      }
    }
    return -1;
  }

  myForEach(callback) {
    for (let i = 0; i < this.length; i++) {
      callback(this.#value[i], i, this);
    }
  }

  myMap(callback) {
    const mapped = [];
    for (let i = 0; i < this.length; i++) {
      mapped.push(callback(this.#value[i], i, this));
    }
    return mapped;
  }

  myFilter(callback) {
    const result = {};
    let newIndex = 0;

    for (let i = 0; i < this.length; i++) {
      if (callback(this.#value[i], i, this)) {
        result[newIndex] = this.#value[i];
        newIndex++;
      }
    }

    this.#value = result;
    this.length = newIndex;
    return this.getValue();
  }

  mySome(callback) {
    for (let i = 0; i < this.length; i++) {
      if (callback(this.#value[i], i, this)) {
        return true;
      }
    }
    return false;
  }

  myEvery(callback) {
    for (let i = 0; i < this.length; i++) {
      if (!callback(this.#value[i], i, this)) {
        return false;
      }
    }
    return true;
  }

  myReduce(callback, initialValue) {
    if (this.length === 0 && initialValue === undefined) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    let accumulator = initialValue !== undefined ? initialValue : this.#value[0];
    let startIndex = initialValue !== undefined ? 0 : 1;
    for (let i = startIndex; i < this.length; i++) {
      accumulator = callback(accumulator, this.#value[i], i, this);
    }
    return accumulator;
  }

  myUnique() {
    const result = {};
    let newIndex = 0;
    for (let i = 0; i < this.length; i++) {
      let exists = false;
      for (let j = 0; j < newIndex; j++) {
        if (result[j] === this.#value[i]) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        result[newIndex] = this.#value[i];
        newIndex++;
      }
    }
    this.#value = result;
    this.length = newIndex;
    return this.getValue();
  }

  myDifference(otherArray) {
    const hasItem = (val) => {
      if (otherArray instanceof MyArray) {
        return otherArray.myIncludes(val);
      }
      return otherArray.includes(val);
    };

    const result = {};
    let newIndex = 0;
    for (let i = 0; i < this.length; i++) {
      if (!hasItem(this.#value[i])) {
        result[newIndex] = this.#value[i];
        newIndex++;
      }
    }
    this.#value = result;
    this.length = newIndex;
    return this.getValue();
  }
}

class MyString extends MyClass {
  #value;

  constructor(value) {
    super();
    this.#value = String(value);
    this.length = this.#value.length;
  }

  getValue() {
    return this.#value;
  }

  myCharAt(index) {
    if (index >= this.length || index < -this.length) {
      return undefined;
    }
    if (index < 0) {
      return this.#value[this.length + index];
    }
    return this.#value[index];
  }

  myIncludes(element) {
    return this.myIndexOf(String(element)) !== -1;
  }

  myIndexOf(element, index = 0) {
    const target = String(element);
    let start = index < 0 ? 0 : index;
    if (target.length === 0) return Math.min(start, this.length);
    if (start > this.length - target.length) return -1;

    for (let i = start; i <= this.length - target.length; i++) {
      let substring = "";
      for (let j = 0; j < target.length; j++) {
        substring += this.#value[i + j];
      }
      if (substring === target) {
        return i;
      }
    }
    return -1;
  }

  mySlice(start = 0, end = this.length, step = 1) {
    if (step <= 0) return "";
    let s = start < 0 ? Math.max(0, this.length + start) : start;
    let e = end < 0 ? Math.max(0, this.length + end) : Math.min(this.length, end);
    let result = "";
    for (let i = s; i < e; i += step) {
      result += this.#value[i];
    }
    return result;
  }

  myStartsWith(element, index = 0) {
    const target = String(element);
    const start = index < 0 ? 0 : index;
    if (start > this.length) return false;
    return this.mySlice(start, start + target.length) === target;
  }

  myEndsWith(element, endPosition = this.length) {
    const target = String(element);
    const end = Math.max(0, Math.min(this.length, endPosition));
    const start = end - target.length;
    if (start < 0) return false;
    return this.mySlice(start, end) === target;
  }

  myRepeat(count) {
    let result = "";
    for (let i = 0; i < count; i++) {
      result += this.#value;
    }
    return result;
  }

  myTrim() {
    let start = 0;
    let end = this.length - 1;
    while (start <= end && this.#value[start] === " ") {
      start++;
    }
    while (end >= start && this.#value[end] === " ") {
      end--;
    }
    return this.mySlice(start, end + 1);
  }

  myToLowerCase() {
    let result = "";
    const simpleCaseMap = new Map([
      ["A", "a"], ["B", "b"], ["C", "c"], ["D", "d"], ["E", "e"], ["F", "f"],
      ["G", "g"], ["H", "h"], ["I", "i"], ["J", "j"], ["K", "k"], ["L", "l"],
      ["M", "m"], ["N", "n"], ["O", "o"], ["P", "p"], ["Q", "q"], ["R", "r"],
      ["S", "s"], ["T", "t"], ["U", "u"], ["V", "v"], ["W", "w"], ["X", "x"],
      ["Y", "y"], ["Z", "z"]
    ]);
    for (let i = 0; i < this.length; i++) {
      result += simpleCaseMap.get(this.#value[i]) || this.#value[i];
    }
    return result;
  }

  myToUpperCase() {
    let result = "";
    const simpleCaseMap = new Map([
      ["a", "A"], ["b", "B"], ["c", "C"], ["d", "D"], ["e", "E"], ["f", "F"],
      ["g", "G"], ["h", "H"], ["i", "I"], ["j", "J"], ["k", "K"], ["l", "L"],
      ["m", "M"], ["n", "N"], ["o", "O"], ["p", "P"], ["q", "Q"], ["r", "R"],
      ["s", "S"], ["t", "T"], ["u", "U"], ["v", "V"], ["w", "W"], ["x", "X"],
      ["y", "Y"], ["z", "Z"]
    ]);
    for (let i = 0; i < this.length; i++) {
      result += simpleCaseMap.get(this.#value[i]) || this.#value[i];
    }
    return result;
  }

  mySubString(a = 0, b = this.length) {
    const start = Math.max(0, Math.min(a, b));
    const end = Math.min(this.length, Math.max(a, b));
    let temp = "";
    for (let i = start; i < end; i++) {
      temp += this.#value[i];
    }
    return temp;
  }

  myReverseString() {
    let temp = "";
    for (let i = this.length - 1; i >= 0; i--) {
      temp += this.#value[i];
    }
    return temp;
  }

  myIsPalindrome() {
    return this.#value === this.myReverseString();
  }

  myCapitalize() {
    const simpleCaseMap = new Map([
      ["a", "A"], ["b", "B"], ["c", "C"], ["d", "D"], ["e", "E"],
      ["f", "F"], ["g", "G"], ["h", "H"], ["i", "I"], ["j", "J"],
      ["k", "K"], ["l", "L"], ["m", "M"], ["n", "N"], ["o", "O"],
      ["p", "P"], ["q", "Q"], ["r", "R"], ["s", "S"], ["t", "T"],
      ["u", "U"], ["v", "V"], ["w", "W"], ["x", "X"], ["y", "Y"],
      ["z", "Z"]
    ]);

    const letterRegex = /[a-zA-Z]/;
    let i = 0;

    while (i < this.length && !letterRegex.test(this.#value[i])) {
      i++;
    }

    if (i >= this.length) {
      return this.#value;
    }

    const chars = this.#value.split("");
    chars[i] = simpleCaseMap.get(chars[i]) || chars[i];
    this.#value = chars.join("");
    return this.#value;
  }
}

class MyNumber extends MyClass {
  #value;
  constructor(value) {
    super();
    this.#value = Number(value);
  }

  getValue() {
    return this.#value;
  }

  myPow(exponent) {
    if (exponent === 0) return 1;
    let result = 1;
    const absExp = Math.abs(exponent);
    for (let i = 0; i < absExp; i++) {
      result *= this.#value;
    }
    return exponent < 0 ? 1 / result : result;
  }

  mySqrt() {
    if (this.#value < 0) return undefined;
    if (this.#value === 0) return 0;

    let guess = this.#value / 2;
    let prev = 0;

    while (Math.abs(guess - prev) > 0.000001) {
      prev = guess;
      guess = (guess + this.#value / guess) / 2;
    }

    return guess;
  }

  myTrunc() {
    return this.#value >= 0 ? Math.floor(this.#value) : Math.ceil(this.#value);
  }
}