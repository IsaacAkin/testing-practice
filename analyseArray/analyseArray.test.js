import analyseArray from './analyseArray.js';

test(`the correct values are: average=3, min=1, max=5, length=5`, () => {
    let object = analyseArray([1, 2, 3, 4, 5]);
    expect(object).toMatchObject(
        {
            average: 3,
            min: 1,
            max: 5,
            length: 5
        }
    );
});

test(`the correct values are: average=5, min=2, max=9, length=7`, () => {
    object = analyseArray([2, 6, 3, 7 , 8, 9, 2]);
    expect(object).toMatchObject(
        {
            average: 5,
            min: 2,
            max: 9,
            length: 7
        }
    );
});