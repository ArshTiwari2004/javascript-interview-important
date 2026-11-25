// Throttle ensures a function executes at most once within a specified time interval, even if it's called repeatedly.
// Example: A user keeps scrolling. Instead of running a function on every scroll event, throttle limits it to once every 500ms.

function throttle(fn, delay)
{
    // implemeting throttle here 

    let lastcall = 0;

    return function (...args)
    {
        const now = Date.now();

        if(now - lastcall >= delay)
        {
            // then we have to call 
            lastcall = now;
            fn(...args);
        }
    }
}

const throttledGreet = throttle(greet, 1000);

throttledGreet(); // Executes
throttledGreet(); // Ignored
throttledGreet(); // Ignored

// After 1 second:
throttledGreet(); // Executes