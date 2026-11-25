
// i have to implement my custom map without using built in map 

function custommap(arr, callback)
{
    let result = [];

    for(let i=0; i<arr.length; i++)
    {
       result.push(callback(arr[i], i , arr)); // main imp line, remeber this 
       // callback has (current element, curr index, original array)
    }

    return result;
}

const numbers = [1, 2, 3, 4];

// const result = numbers.map(num => num * 2); // map returns a new array 
const result = custommap(numbers, num => num * 2);

console.log(result); // [2, 4, 6, 8]