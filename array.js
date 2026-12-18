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
    // elements.forEach((element) => this.myPush(element));
    for (let i = 0; i < elements.length; i++) {
      this.myPush(elements[i]);
    }
  }

  getValue() {
    return Object.values(this.#value);
  }

  // Get element at a specific index
  myAt(index) {
    if (index >= this.length || index < -this.length) {
      return undefined;
    }
    if(index < 0){
        return this.#value[this.length + index];
    }
    return this.#value[index];
  }

  // Add element to the end
  myPush(element) {
    this.#value[this.length] = element;
    this.length++;
    // return this.length;
  }

  // Remove the last element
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
    // return this.length;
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
    return undefined;
  }

    myForEach(callback) {
      for(let i = 0; i < this.length; i++) {
        callback(this.#value[i], i, this);
      }
    }

    myMap(callback) {
      for(let i = 0; i < this.length; i++) {
        this.#value[i] = callback(this.#value[i], i, this);
      }
      return this.getValue();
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
      let accumulator = initialValue !== undefined ? initialValue : this.#value[0];
      let startIndex = initialValue !== undefined ? 0 : 1;
      for (let i = startIndex; i < this.length; i++) {
        accumulator = callback(accumulator, this.#value[i], i, this);
      }
      return accumulator;
    }   

    myUnique() {
      const result = [];
      for (let i = 0; i < this.length; i++) {
        if (!result.includes(this.#value[i])) {
          result.push(this.#value[i]);
        }
      }
      this.#value = result;
      this.length = result.length;
      return this.getValue();
    }

    myDifference(otherArray) {
      const result = [];
      for (let i = 0; i < this.length; i++) {
        if (!otherArray.includes(this.#value[i])) {
          result.push(this.#value[i]);
        }
      }
      this.#value = result;
      this.length = result.length;
      return this.getValue();
    }

  }
const myArr = new MyArray(20,30,40,0,1,2);
// console.log(myArr.myPush(1)); // 1
// console.log(myArr.myPush(2)); // 2
// console.log(myArr.myPush(3)); // 3
// console.log(myArr.myAt(5)); // 2
// console.log(myArr.myPop()); // 3
// console.log(myArr.myShift()); // 1
// console.log(myArr.myUnshift(0)); // 2
// console.log(myArr.myIncludes(30)); // true
// console.log(myArr.myIndexOf(30)); // 1
// console.log(myArr.myLastIndexOf(30)); // 1
// console.log(myArr.myFind((element) => element > 0)); // 30
// console.log(myArr.myFindIndex((element) => element > 0)); // 1
// console.log(myArr.myForEach((element, index, arr) => console.log(`Element at index ${index} is ${element} and array is ${arr.getValue()}`)));
// console.log(myArr.myMap((element, index, arr) => element * 2)); // [40, 60, 80, [0, 1, 2]]
// console.log(myArr.myFilter((element, index, arr) => element > 19)); // [20, 30, 40, 1, 2]
// console.log(myArr.mySome((element, index, arr) => element > 19)); // true
// console.log(myArr.myEvery((element, index, arr) => element >= 0)); // false
// console.log(myArr.myReduce((accumulator, currentValue, index, arr) => accumulator + currentValue, 0)); // 125
console.log(myArr.getLength()); // [20, 30, 40, 0, 1, 2]

class MyString extends MyClass {
    #value;

    constructor(value) {
      super();
      this.#value = value;
      this.length = value.length;
    }

    myCharAt(index) {
    if (index >= this.length || index < -this.length) {
      return undefined;
    }
    if(index < 0){
        return this.#value[this.length + index];
    }
    return this.#value[index];
  }

    myIncludes(element) {
    for (let i = 0; i < this.length; i++) {
      if (this.#value[i] === element) {
        return true;
      }
    }
    return false;
  }

    myIndexOf(element, index) {
    if (index === undefined || index < 0) {
      index = 0;
    }
    if (index > this.length - 1) {
      return -1;
    }
    for (let i = index; i < this.length; i++) {
      let substring = "";
      for(let j = 0; j < element.length; j++) {
        substring += this.#value[i + j];
      }
      if (substring === element) {
        return i;
      }
    }
  }

    mySlice(start, end, step) {
      let result = "";
      if (start === undefined) {
        start = 0;
      }
      if (end === undefined) {
        end = this.length;
      }
      if (step === undefined) {
        step = 1;
      }
      if (start < 0) {
        start = this.length - start;
      }
      if (end < 0) {
        end = this.length - end;
      }
      for (let i = start; i < end; i += step) {
        result += this.#value[i];
      }
      return result;
    }

    myStartsWith(element, index) {
      if (index === undefined || index < 0) {
      index = 0;
      }
      if (index > this.length - 1) {
        return false;
      }
      let substring = this.mySlice(index, index + element.length);
      return substring === element;
    }

    myEndsWith(element, index) {
      if (index === undefined || index < 0) {
      index = 0;
      }
      if (index > this.length - 1) {
        return false;
      }
      let substring = this.mySlice(this.length-element.length, this.length);
      return substring === element;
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
      while (this.#value[start] === " ") {
        start++;
      }
      while (this.#value[end] === " ") {
        end--;
      }
      return this.mySlice(start, end + 1);
    }

    myToLowerCase() {
      let result = "";
      const simpleCaseMap = new Map([
        ['A', 'a'],['B', 'b'],['C', 'c'],['D', 'd'],['E', 'e'],['F', 'f'],['G', 'g'],['H', 'h'],['I', 'i'],['J', 'j'],['K', 'k'],['L', 'l'],['M', 'm'],['N', 'n'],['O', 'o'],['P', 'p'],['Q', 'q'],['R', 'r'],['S', 's'],['T', 't'],['U', 'u'],['V', 'v'],['W', 'w'],['X', 'x'],['Y', 'y'],['Z', 'z']
      ]);
      for (let i = 0; i < this.length; i++) {
        result += simpleCaseMap.get(this.#value[i]) || this.#value[i];
      }
      return result;
    }

    myToUpperCase() {
      let result = "";
      const simpleCaseMap = new Map([
        ['a', 'A'],['b', 'B'],['c', 'C'],['d', 'D'],['e', 'E'],['f', 'F'],['g', 'G'],['h', 'H'],['i', 'I'],['j', 'J'],['k', 'K'],['l', 'L'],['m', 'M'],['n', 'N'],['o', 'O'],['p', 'P'],['q', 'Q'],['r', 'R'],['s', 'S'],['t', 'T'],['u', 'U'],['v', 'V'],['w', 'W'],['x', 'X'],['y', 'Y'],['z', 'Z']
      ]);
      for (let i = 0; i < this.length; i++) {
        result += simpleCaseMap.get(this.#value[i]) || this.#value[i];
      }
      return result;  
    }

    mySubString(a,b){
      if(!a) a=0;
      if(!b) b=this.length;
      let temp = "";
      for (let i = a; i < b; i++) {
        temp += this.#value[i];
      }
      return temp;
    }

    myReversString(){
      let temp = "";
      for (let i = this.length-1; i >= 0; i--) {
        temp += this.#value[i];
      }
      return temp;
    }

    myIsPalindrome(){
      let temp =this.myReversString();
      // console.log(this);
      // console.log(temp);
      if(this.#value==temp){
        return true;
      } else{
        return false;
      }
    }

    myCapitalize() {
  const simpleCaseMap = new Map([
    ['a', 'A'], ['b', 'B'], ['c', 'C'], ['d', 'D'], ['e', 'E'],
    ['f', 'F'], ['g', 'G'], ['h', 'H'], ['i', 'I'], ['j', 'J'],
    ['k', 'K'], ['l', 'L'], ['m', 'M'], ['n', 'N'], ['o', 'O'],
    ['p', 'P'], ['q', 'Q'], ['r', 'R'], ['s', 'S'], ['t', 'T'],
    ['u', 'U'], ['v', 'V'], ['w', 'W'], ['x', 'X'], ['y', 'Y'],
    ['z', 'Z']
  ]);

  let result = this.#value;

  let i = 0;

  let ch = this.#value[0];

  while(!this.#value[i]==/[a-zA-Z]/){
    i++;
    ch = this.#value[i];
    console.log(ch)
  }

  this.#value="";

  for(let j = 0; j < this.length;j++){
    if(i==j){
      this.#value+=simpleCaseMap.get(ch) || ch;
      console.log("hi")
      console.log(this.#value)
      continue;
    }
    this.#value+=result[j];
  }
  // result[i] = simpleCaseMap.get(ch) || ch;

  // this.#value = result;
  return this.#value;
}
}
let myStr = new MyString("Hello, World!");
// console.log(myStr.myIncludes("H")); // true
// console.log(myStr.myIncludes("z")); // false
// console.log(myStr.myCharAt(0)); // "H"
// console.log(myStr.myIndexOf("ld"));
// console.log(myStr.mySlice(0, -4)); // "Hello"
// console.log(myStr.myStartsWith("Hello")); // true
// console.log(myStr.myEndsWith("World!")); // true
// console.log(myStr.myRepeat(3)); // "Hello, World!Hello, World!Hello, World!"
// console.log(myStr.myTrim()); // "Hello, World!" 
// console.log(myStr.myToLowerCase()); // "HELLO, WORLD!"
// console.log(myStr.myToUpperCase()); // "hello, world!"  
// let new_ = myStr.myReversString();
// console.log(new_);
let str = new MyString("opopo");
console.log(str.myCapitalize())

class MyNumber extends MyClass {
  #value;
  constructor(value){
    super();
    this.#value=value;
  }

  getValue() {
    return this.#value;
  }

  myPow(exponent) {
      let result = 1;
      for (let i = 0; i < exponent; i++) {
        result *= this.#value;
      }
      return result;
    }

    mySqrt() {
      if (this.#value < 0) return undefined;

      let guess = this.#value / 2;
      let prev = 0;

      while (Math.abs(guess - prev) > 0.000001) {
        prev = guess;
        guess = (guess + this.#value / guess) / 2;
      }

      return guess;
    }

    myTrunc() {
      if (this.#value >= 0) {
        return Math.floor(this.#value);
      }
      return Math.ceil(this.#value);
    }

}

let n = new MyNumber(80);
console.log(n.getValue());