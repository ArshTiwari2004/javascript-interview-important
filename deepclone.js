
const obj = {
    name: "Arsh",
    skills: {
        frontend: "React",
        backend: "Java"
    }
};


function deepClone(obj) {
    // Handle primitive values and null
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    let result = Array.isArray(obj) ? [] : {}; // empty array or object

    for (let key in obj) {
        result[key] = deepClone(obj[key]);
    }

    return result;
}



const cloned = deepClone(obj);

cloned.skills.backend = "Spring Boot";

console.log(obj.skills.backend); // Java