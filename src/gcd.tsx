import { Form, ActionPanel, Action, showToast, Toast } from "@raycast/api";

type Values = {
  inputA: string;
  inputB: string;
};

// Function to calculate GCD using Euclidean algorithm
function calculateGCD(a: number, b: number): number {
  // Make sure we work with absolute values
  a = Math.abs(a);
  b = Math.abs(b);
  
  // Euclidean algorithm
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  
  return a;
}

export default function Command() {
  function handleSubmit(values: Values) {
    const numA = parseInt(values.inputA);
    const numB = parseInt(values.inputB);
    
    // Validate inputs
    if (isNaN(numA) || isNaN(numB)) {
      showToast({
        style: Toast.Style.Failure,
        title: "Invalid Input",
        message: "Please enter valid integers",
      });
      return;
    }
    
    if (numA === 0 && numB === 0) {
      showToast({
        style: Toast.Style.Failure,
        title: "Invalid Input",
        message: "Both numbers cannot be zero",
      });
      return;
    }
    
    // Calculate GCD
    const gcd = calculateGCD(numA, numB);
    
    showToast({
      style: Toast.Style.Success,
      title: "GCD Calculated",
      message: `GCD of ${numA} and ${numB} is ${gcd}`,
    });
  }

  return (
    <Form
      actions={
        <ActionPanel>
          <Action.SubmitForm onSubmit={handleSubmit} />
        </ActionPanel>
      }
    >
      <Form.Description text="Enter two numbers to find their Greatest Common Divisor (GCD)" />
      <Form.TextField id="inputA" title="First Number" placeholder="Enter an integer" />
      <Form.TextField id="inputB" title="Second Number" placeholder="Enter an integer" />
    </Form>
  );
}
