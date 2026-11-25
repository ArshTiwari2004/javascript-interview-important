// Group an array of objects by a property

const users = [
    { name: "Arsh", department: "IT" },
    { name: "Rahul", department: "HR" },
    { name: "Priya", department: "IT" },
    { name: "Aman", department: "HR" },
    { name: "Neha", department: "Finance" }
];

// Group all objects that have the same department into separate arrays.
// expected output ->
// {
//     IT: [
//         { name: "Arsh", department: "IT" },
//         { name: "Priya", department: "IT" }
//     ],
//     HR: [
//         { name: "Rahul", department: "HR" },
//         { name: "Aman", department: "HR" }
//     ],
//     Finance: [
//         { name: "Neha", department: "Finance" }
//     ]
// }

function groupBy(arr, property) {
    let result = {};

    for (let i = 0; i < arr.length; i++) {
        let key = arr[i][property];

        if (result[key]) {
            result[key].push(arr[i]);
        } else {
            result[key] = [arr[i]];
        }
    }

    return result;
}

console.log(groupBy(users, "department"));