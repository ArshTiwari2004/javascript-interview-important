function debounce(fn, delay)
{
   // implementation 
   let timer;

   return function(...args)
   {
    clearTimeout(timer);
    
    timer = setTimeout(() => 
    {
        fn(...args);
    }, delay)
   }
}

function search(query) {
    console.log("API called:", query);
}

const debouncedSearch = debounce(search, 500);

debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");
debouncedSearch("java");
debouncedSearch("javascript");