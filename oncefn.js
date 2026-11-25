// Implement once(fn) so that the given function executes only once, even if it is called multiple times.


function once(fn) {
    let called = false;
    let result;

    return function (...args) {
        if (!called) {
            called = true;
            result = fn(...args);
        }

        return result;
    };
}