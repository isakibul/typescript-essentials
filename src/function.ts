/**
 * Typed parameter
 * Typed return value
 * Optional parameter
 * Default value
 * Rest parameter
 */

/**
 * Adds two numbers
 * @param a
 * @param b
 * @returns - sum of a and b
 */
function addNums(a: number, b: number): number {
  return a + b;
}
console.log(addNums(1, 3));

function greet(name: string, msg: string = "Welcome!", ...rest: string[]) {
  console.log(`Hello ${name}! ${msg}`);
  console.log(rest);
}
greet("Sakib", "How are you?", "Have a nice day!", "Take care!");

enum Role {
  DEVELOPER = "DEVELOPER",
  HR = "HR",
}

const employees: {
  id: number;
  name: string;
  role: Role;
}[] = [];

employees.push({ id: 1, name: "Sakib", role: Role.DEVELOPER });
employees.push({ id: 2, name: "Raju", role: Role.HR });

console.log(employees);

function findById(id: number): {
  id: number;
  name: string;
  role: Role;
} {
  const user = employees.find((emp) => emp.id === id);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}

console.log(findById(1));
