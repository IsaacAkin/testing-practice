import capitalise from './capitalise.js';

test(`The first character of the new string must be capitalised like so: Hello`, () => {
    expect(capitalise('hello')).toMatch(/^[A-Z]/);
});

test(`The first character of the new string must be capitalised like so: Goodbye`, () => {
    expect(capitalise('goodbye')).toMatch(/^[A-Z]/);
});

test(`The first character of the new string must be capitalised like so: Farewell`, () => {
    expect(capitalise('farewell')).toMatch(/^[A-Z]/);
});