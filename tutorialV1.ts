// interface UserInterface {
//     id: number;
//     name: string;
//     age?: number;
//     greet(message: string): void;
// }

// const User: UserInterface = {
//     id: 2,
//     name: "John Doe",
//     greet(message) {
//         console.log(message);
//     }
// };

// User.greet("Hello");

// if(!User.age) {
//     console.log("Age is not defined");
// } else {
//     console.log(User.age);
// }

// type IDFieldType = string | number;


// const printID = (id: IDFieldType) => {
//     console.log('ID:' + id);
// }

// printID("123");


interface BusinessPartner {
    name: string;
    creditScore: number;
}

interface UserIdentity {
    id: number;
    email: string;
}

type Employee = BusinessPartner & UserIdentity;

const signContract = (employee: Employee) => {
    console.log("Contract signed by" + employee.name + "with email: " + employee.email);
}

signContract({name: "Pedro", creditScore: 800, id: 34, email: "pedro@gmail.com"});