// Find the most frequently occurring value in an array or string 

function mostfrequent(str)
{
    let freq = {};

    for(let i=0; i<str.length; i++)
    {
        let char = str[i];

        if(freq[char])
        {
            freq[char]++;
        }
        else{
            freq[char] = 1;
        }
    }

    // now i have the count of each element in the string of how many times it comes

    let maxcount = 0;
    let maxchar = "";

    for(let char in freq)
    {
        if(freq[char] > maxcount)
        {
            maxcount = freq[char];
            maxchar = char;
        }
    }
    return maxchar;
}

console.log(mostfrequent("aabbcccdd"));