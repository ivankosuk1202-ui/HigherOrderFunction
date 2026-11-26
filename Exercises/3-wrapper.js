'use strict';

const contract = (fn, ...types) => {
  const resultType = types[types.length - 1];
  const argTypes = types.slice(0, -1);

  return (...args) => {
    for (let i = 0; i < argTypes.length; i++) {
      const expectedType = argTypes[i].name.toLowerCase();
      if (typeof args[i] !== expectedType) {
        throw new TypeError(
          `Аргумент ${i + 1} має бути типу ${argTypes[i].name}`
        );
      }
    }

    const result = fn(...args);
    const expectedResultType = resultType.name.toLowerCase();

    if (typeof result !== expectedResultType) {
      throw new TypeError(
        `Результат має бути типу ${resultType.name}`
      );
    }

    return result;
  };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.dir(addNumbers(2, 3));

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.dir(concatStrings('Hello ', 'world!')); 
module.exports = { contract };
