// A shallow copy creates a new object, but nested objects are still shared by reference.
const original = {
    name: "Arsh",
    address: {
        city: "Delhi"
    }
};

const copy = { ...original };

copy.name = "Rahul";
copy.address.city = "Mumbai";

console.log(original.name);          // Arsh
console.log(original.address.city);  // Mumbai


// A deep copy creates a completely independent copy, including nested objects.

const origina = {
    name: "Arsh",
    address: {
        city: "Delhi"
    }
};

const copy = structuredClone(origina); // for deep cloning you use structuredClone(arr)

copy.address.city = "Mumbai";

console.log(origina.address.city); // Delhi
console.log(copy.address.city);    // Mumbai