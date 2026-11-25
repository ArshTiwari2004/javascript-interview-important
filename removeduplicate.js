// Remove duplicate primitive values from an array

// const arr = [1, 2, 3, 2, 4, 1, "hello", "hello", true, false, true];

// [1, 2, 3, 4, "hello", true, false]

function removeduplicate(arr)
{
    let result = [];
    let seen = new Set();

    for(let i=0; i<arr.length; i++)
    {
        if(!seen.has(arr[i]))
        {
            seen.add(arr[i]);
            result.push(arr[i]);
        }
    }
    return result;
}

console.log(removeduplicate([1, 2, 3, 2, 4, 1, "hello", "hello", true, false, true]));