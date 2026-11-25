// implement a frequency counter 

// input ->
// const arr = [1, 2, 2, 3, 3, 3, 4];
// output ->
// {
//     1: 1,
//     2: 2,
//     3: 3,
//     4: 1
// }

function freqcounter(arr)
{
    // implementation 
    let freq = {};

    for(let i=0; i<arr.length; i++)
    {
        let num = arr[i];

        if(freq[num])
        {
            freq[num]++;
        }
        else{
            freq[num] = 1;
        }
    }
    return freq;
}


console.log(freqcounter([1, 2, 2, 3, 3, 3, 4]));