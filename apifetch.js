async function fetchUsers() 
{
    try 
    {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok)  // check from 200 - 299 
        {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json(); // convert to json 

        return data;

    } catch (error) 
    {
        console.log("Error fetching users:", error.message);
        throw error;
    }
}

fetchUsers()
    .then(users => console.log(users))
    .catch(error => console.log(error));

// async → makes a function return a Promise.
// await → waits for a Promise to settle and gives you its resolved value.
// async/await → makes asynchronous code easier to read.