export default function capitalise(string) {
    // Turns the first character of the string to upper case
    const toCaps = string[0].toUpperCase() + string.slice(1);
    return toCaps;
}