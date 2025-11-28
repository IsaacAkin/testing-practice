import reverseString from './reverseString.js';

test(`The new string must be: olleh`, () => {
    expect(reverseString('hello')).toBe('olleh');
});

test(`The new string must be: worromot`, () => {
    expect(reverseString('tomorrow')).toBe('worromot');
});