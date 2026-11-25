// Chunk an array into groups of a given size
// will be using slice 

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function chunkArray(arr, size) 
{
    let result = [];

    for (let i = 0; i < arr.length; i += size) 
    {
        result.push(arr.slice(i, i + size)); // does not include i + size
    }

    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8, 9], 4));