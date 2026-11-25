const p1 = Promise.resolve("first");
const p2 = Promise.resolve("Second");
const p3 = Promise.resolve("Third");


Promise.all([p1,p2,p3])
   .then(result => console.log(result))
   .catch(error => console.log(error));


   
// Other important Promise methods:
// Method	What it does
// Promise.all()	Resolves when all succeed; rejects if one fails
// Promise.allSettled()	Waits for all promises, regardless of success or failure
// Promise.race()	Returns the first promise that settles
// Promise.any()	Returns the first successfully resolved promise
// Promise.resolve()	Creates a fulfilled promise
// Promise.reject()	Creates a rejected promise


