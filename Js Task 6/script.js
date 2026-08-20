let employees = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 45000,
        experience: 2,
        skills: ["HTML", "CSS", "JavaScript"],
        joiningDate: new Date("2024-06-15")
    },
    {
        id: 102,
        name: "Bala",
        department: "HR",
        salary: 55000,
        experience: 4,
        skills: ["Communication", "Recruitment", "Excel"],
        joiningDate: new Date("2022-03-10")
    },
    {
        id: 103,
        name: "Kumar",
        department: "IT",
        salary: 65000,
        experience: 5,
        skills: ["JavaScript", "React", "Node.js"],
        joiningDate: new Date("2021-08-20")
    },
    {
        id: 104,
        name: "Ravi",
        department: "Finance",
        salary: 50000,
        experience: 3,
        skills: ["Excel", "Accounting", "Tally"],
        joiningDate: new Date("2023-01-12")
    },
    {
        id: 105,
        name: "Priya",
        department: "IT",
        salary: 75000,
        experience: 7,
        skills: ["Java", "Spring Boot", "SQL"],
        joiningDate: new Date("2019-11-05")
    },
    {
        id: 106,
        name: "Divya",
        department: "Marketing",
        salary: 40000,
        experience: 2,
        skills: ["Marketing", "SEO", "Content Writing"],
        joiningDate: new Date("2024-09-18")
    },
    {
        id: 107,
        name: "Vijay",
        department: "IT",
        salary: 85000,
        experience: 8,
        skills: ["Java", "Spring Boot", "React"],
        joiningDate: new Date("2018-07-25")
    },
    {
        id: 108,
        name: "Suresh",
        department: "HR",
        salary: 120000,
        experience: 6,
        skills: ["Recruitment", "Communication", "Excel"],
        joiningDate: new Date("2020-12-01")
    }
];




console.log(employees);


// // 1 .Display All Employess

// employees.forEach(employee => {
//     console.log(employee.name); 
// });

// // 2.Find employees

// let highsal = employees.filter(employee =>{

//    return employee.salary >= 40000
// })

// .map(employee =>{
//     return employee.salary
//    })

// console.log(highsal);

// // 3.Find a particular employee

// let findemploye = employees.find(employee =>{
//     return employee.id === 105
// })
// console.log(findemploye);

// // 4.Calculate total salary

// let totalsalary = employees.reduce((total,employee) =>{
//     return total + employee.salary
// },0);
// console.log(totalsalary);

// // 5.Check salary condition

// let somesal = employees.some((employee)=>{
//     return employee.salary >100000

// })
// console.log(somesal);

// // 6.Check experience

// let everyemploye = employees.every((employee)=>{
//     return employee.experience > 1

// })
// console.log(everyemploye);

// // 7 Sort employees

// let sortsalary = [...employees].sort((a,b)=>{
//     return b.salary - a.salary
// })
// console.log(sortsalary);

// // 8 Array manipulation
// // Add a new employee using push().
// let newEmployee = {
//     id: 109,
//     name: "Manoj",
//     department: "IT",
//     salary: 50000,
//     experience: 3,
//     skills: ["JavaScript", "React"]
// };

// employees.push(newEmployee)
// console.log(employees);


// //Remove the last employee using pop().

// employees.pop()
// console.log(employees);

// // employee at the beginning using unshift().

// let firstEmployee = {
//     id: 110,
//     name: "Ajay",
//     department: "HR",
//     salary: 45000,
//     experience: 2,
//     skills: ["Excel", "Communication"]
// };

// employees.unshift(firstEmployee)
// console.log(employees);

// // Remove the first employee using shift().

// employees.shift()
// console.log(employees);

// //9 Destructuring

// let employee = employees[0]

// let { name , department ,salary}= employee
// console.log(name);
// console.log(department);
// console.log(salary);

// let [skills1 , skills2 ,skills3] = employee.skills
// console.log(skills1);
// console.log(skills2);
// console.log(skills3);

// //10 Spread operator

// let newEmployees = [...employees];

// console.log(newEmployees);

// //11 rest Operator

// function employeeskills(name,...skills) {
//     console.log("Employee :" + name);
//       console.log("Skills :" + skills);
    
    
// }
// employeeskills("Arun","Html","JavaScript", "React", "Node.js")

// 12 Functions

//     let employeess = [
//     { name: "Arun", salary: 30000 },
//     { name: "Kumar", salary: 40000 },
//     { name: "Ravi", salary: 35000 }
// ];

// // 1. Add Employee
// function addEmployee(name, salary) {
//     let employee = {
//         name: name,
//         salary: salary
//     };

//     employees.push(employee);
//     console.log("Employee added successfully");
    
    
// }console.log(employeess);

// // 2. Delete Employee
// function deleteEmployee(name) {
//     employees = employees.filter(function(employee) {
//         return employee.name !== name;
//     });

//     console.log("Employee deleted");
// }   

// // 3. Search Employee
// function searchEmployee(name) {
//     let employee = employees.find(function(employee) {
//         return employee.name === name;
//     });

//     console.log(employee);
// }

// // 4. Calculate Total Salary
// function calculateTotalSalary() {
//     let total = employees.reduce(function(sum, employee) {
//         return sum + employee.salary;
//     }, 0);

//     console.log("Total Salary:", total);
// }

// // 5. Display Employees
// function displayEmployees() {
//     console.log(employeess);
// }


// // Call all functions

// addEmployee("Vijay", 45000);

// searchEmployee("Kumar");

// calculateTotalSalary();

// deleteEmployee("Ravi");

// displayEmployees();

//13 Conditional statements

// employees.forEach(employee => {

//     if (employee.salary >= 0 && employee.salary <= 30000) {
//         console.log(employee.name + " → Junior");
//     }
//     else if (employee.salary >= 30001 && employee.salary <= 60000) {
//         console.log(employee.name + " → Mid Level");
//     }
//     else if (employee.salary > 60000) {
//         console.log(employee.name + " → Senior");
//     }

// });

// // 14 date

// // Display joining year and month

// employees.forEach(employee => {

//     let year = employee.joiningDate.getFullYear();
//     let month = employee.joiningDate.getMonth();

//     console.log("Name:", employee.name);
//     console.log("Joining Year:", year);
//     console.log("Joining Month:", month + 1);
//     console.log("-------------------");

// });

// 15

let employeeId = Number(prompt("Enter Employee ID:"));

let employee = employees.find(employee => {
    return employee.id === employeeId;
});

if (employee) {
    console.log("Employee Found");
    console.log("ID:", employee.id);
    console.log("Name:", employee.name);
    console.log("Department:", employee.department);
    console.log("Salary:", employee.salary);
    console.log("Experience:", employee.experience);
    console.log("Skills:", employee.skills);
    console.log("Joining Date:", employee.joiningDate);
}
else {
    console.log("Employee not found");
}