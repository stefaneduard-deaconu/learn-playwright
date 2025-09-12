import {test as base} from '@playwright/test';

let counter = 0;
const test = base.extend({
    // TODO Stefan, keep fixtures simple
    counterFixture: [async ({}, use) => {
        counter++;
        await use(counter);
    }, {scope: 'test' /* 'worker' | 'test' | 'suite' */}], // TODO test=isolated, worker=shared, suite=shared per file
}); // <--- this makes the fixture run once per worker

// You add fixture as a simple function parameter
test('Test 1', async ({counterFixture}) => {
    console.log('Test 1 Counter:', counterFixture);
});
test('Test 2', async ({counterFixture}) => {
    console.log('Test 2 Counter:', counterFixture);
});
test('Test 3', async ({counterFixture}) => {
    console.log('Test 3 Counter:', counterFixture);
});

