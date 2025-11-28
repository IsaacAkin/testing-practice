import calculator from './calculator.js';

test(`5 + 2 should equal 7`, () => {
    expect(calculator.add(5, 2)).toBe(7);
});

test(`5 - 2 should equal 3`, () => {
    expect(calculator.subtract(5, 2)).toBe(3);
});

test(`5 / 2 should equal 2.5`, () => {
    expect(calculator.divide(5, 2)).toBe(2.5);
});

test(`5 x 2 should equal 10`, () => {
    expect(calculator.multiply(5, 2)).toBe(10);
});