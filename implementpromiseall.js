// Implement Promise.all()
// Implement your own version of Promise.all() without using the built-in Promise.all().



function myPromiseAll(promises) {
    return new Promise((resolve, reject) => {
        let result = [];
        let completed = 0;

        if (promises.length === 0)
        {
            resolve([]);
            return;
        }

        for (let i = 0; i < promises.length; i++) 
            {
            Promise.resolve(promises[i])
                .then(value => {
                    result[i] = value;
                    completed++;

                    if (completed === promises.length) 
                    {
                        resolve(result);
                    }
                })
                .catch(error => 
                {
                    reject(error);
                });
        }
    });
}

// result[] stores resolved values.
// completed tracks how many promises have resolved.
// result[i] = value preserves the original order, even if promises resolve at different times.
// Once all promises resolve, call resolve(result).
// If any promise rejects, call reject(error).