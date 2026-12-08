# Lab 04 – Task 10: JavaScript Event Loop

## Predicted Output

1. 1 start
2. 4 end
3. 3 promise
4. 2 timeout

## Actual Output

1 start
4 end
3 promise
2 timeout

## Explanation

The synchronous statements execute first, so "1 start" and "4 end" appear before the asynchronous callbacks. The Promise callback is placed in the microtask queue, while the setTimeout callback is placed in the task queue. Once the call stack becomes empty, JavaScript processes microtasks before moving to the next task. Therefore, the Promise output appears before the timeout output.
