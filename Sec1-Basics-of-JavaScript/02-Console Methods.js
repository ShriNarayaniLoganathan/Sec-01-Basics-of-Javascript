console.log("This is a console message in JavaScript!");
console.error("This is an Error");
console.warn("Warning message");
console.info("Information message!");
console.gebug("Debugging details..");

//Object
const students= [
    {sname: "Shri", grade: "A"},
    {sname: "Vrisaa", grade: "A+"}
];
console.table(students);

console.group("Group Logs");
console.log("Message-1");
console.log("Message-2");
console.groupEnd();

console.groupCollapsed("Collapsed Group");
console.log("Message inside collapsed group");
console.groupEnd();

let isAdult= false;
console.assert(isAdult, "This person is not an adult!!");