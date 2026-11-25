const arr = [1, [2,3], [4,[5,6]], 7]; 

// into [1,2,3,4,5,6,7]
// there is a built in flat() method also 

function flattenarray(arr)
{
   let result = [];
   
  for(let i=0; i<arr.length; i++)
  {
    if(Array.isArray(arr[i]))
    {
        result.push(...flattenarray(arr[i]));
    }
    else{
        result.push(arr[i]); // singular element 
    }
  }
  return result;
}

console.log(flattenarray(arr));

