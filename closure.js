// A closure is a function that remembers the variables from the place where it was created, even after that outer function has finished running
// Think of it like a backpack. When you create a function inside another function, 
// the inner function packs up all the variables it needs from the outer function into a backpack and carries them around wherever it goes

function createCounter() {
  let count = 0; // This variable lives inside createCounter

  // This inner function forms a closure
  return function() {
    count++; // It still remembers 'count'
    console.log(count);
  };
}

const myCounter = createCounter(); // createCounter finishes running here

myCounter(); // Output: 1
myCounter(); // Output: 2