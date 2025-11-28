export default function caesarCipher(str, shift) {
    str = str.toLowerCase();
    let newStr = ''; // where the encoded string is stored
    const alphaCheck = /(\s+)|([\p{P}\p{S}])/u; // check for whitespaces and punctuation

    for (let i = 0; i < str.length; i++) {
        if (alphaCheck.test(str.charAt(i))) {
            // adds whitespace/punctuation to new string
            newStr += str.charAt(i);
            continue;
        }

        let currentChar = str.charCodeAt(i) + shift;
        while (currentChar > 122) {
            currentChar = (currentChar - 122) + 96;
        }
        newStr += String.fromCharCode(currentChar);
    }

    return newStr;
}