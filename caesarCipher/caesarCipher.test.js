import caesarCipher from './caesarCipher.js';

test(`the encoded text should be: khoor zruog`, () => {
    expect(caesarCipher('Hello World', 3)).toBe('khoor zruog');
});

test(`the encoded text should be: khoor, zruog!`, () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('khoor, zruog!');
});

test(`the encoded text should be: ildhyl aol pklz vm thyjo.`, () => {
    expect(caesarCipher('Beware the Ides of March.', 7)).toBe('ildhyl aol pklz vm thyjo.');
});

test(`the encoded text should be: dwl'k usjnw zae sk s vakz xal xgj lzw ygvk!`, () => {
    expect(caesarCipher("Let's carve him as a dish fit for the gods!", 18)).toBe("dwl'k usjnw zae sk s vakz xal xgj lzw ygvk!");
});