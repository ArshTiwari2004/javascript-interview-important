// Implement a retry function for an asynchronous operation


function retry(fn, retries, delay) {
    return new Promise(async (resolve, reject) => {
        for (let i = 0; i < retries; i++) {
            try {
                let result = await fn();
                resolve(result);
                return;
            } catch (error) {
                if (i === retries - 1) {
                    reject(error);
                    return;
                }

                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    });
}