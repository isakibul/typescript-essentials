let message = "msg";
message = "new msg";

const age2 = 30;
const latitue = 10.5;

const numbers2 = [1, 2, 3, "string", false];
const messages2 = ["hello", "world"];

numbers2.push("Hello", true);

function add(a = 0, b = 0) {
  return a + b;
}

add(5, 10);

const user = {
  id: 1,
  name: "John Doe",
  age: 25,
  verified: true,
};

user.name = "Jane Smith";

function printUser(input: typeof user) {}

/**
 * Example with type inference & static types
 */
function validateForm(formData: {
  email: string;
  age: number;
  isAdmin: boolean;
}): boolean {
  const email = formData.email;
  const age = formData.age;
  const isAdmin = formData.isAdmin;

  if (email.includes("@") && age > 18) {
    return true;
  }
  return false;
}

function validateForm2(formData: {
  email: string;
  age: number;
  isAdmin: boolean;
}) {
  const { email, age, isAdmin } = formData;

  return email.includes("@") && age > 18;
}

/**
 * ## Why Type Inference Matters
 *
 * - **Readability**: Reduces clutter by eliminating unnecessary type annotations.
 * - **Developer Efficiency**: Saves time by not requiring explicit types for obvious cases.
 * - **Error Prevention**: Automatically enforces type safety based on inferred types.
 * - **Scalability**: In large codebases, consistent use of inference ensures fewer manual changes during refactoring.
 * - **Fewer Bugs**: Misaligned types are caught early during development rather than at runtime.
 *
 * ---
 *
 * ## Best Practices for Using Type Inference
 *
 * - **Trust TypeScript**
 *   Use inference where it clearly communicates intent, but provide explicit types for:
 *   - Public APIs
 *   - Function parameters
 *   - Complex or ambiguous types
 *
 * - **Combine with Explicit Types**
 *   Use inference for local variables while adding types for complex structures and return values.
 *
 * - **Avoid `any`**
 *   Relying on inference naturally discourages overuse of the `any` type and increases overall type safety.
 */
