import { Form, ActionPanel, Action, showToast, Toast, LaunchProps } from "@raycast/api";
import { useState, useEffect } from "react";

type Values = {
  inputA: string;
  inputB: string;
};

interface Arguments {
  firstNumber: string;
  secondNumber: string;
}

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

export default function Command(props: LaunchProps<{ arguments: Arguments }>) {
  const [result, setResult] = useState<string>("");
  const { firstNumber = "", secondNumber = "" } = props.arguments;

  // Calculate GCD when arguments are provided
  useEffect(() => {
    if (firstNumber && secondNumber) {
      const numA = parseInt(firstNumber);
      const numB = parseInt(secondNumber);
      
      if (!isNaN(numA) && !isNaN(numB) && !(numA === 0 && numB === 0)) {
        const gcd = calculateGCD(numA, numB);
        setResult(`GCD of ${numA} and ${numB} is ${gcd}`);
      }
    }
  }, [firstNumber, secondNumber]);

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
      setResult("");
      return;
    }
    
    if (numA === 0 && numB === 0) {
      showToast({
        style: Toast.Style.Failure,
        title: "Invalid Input",
        message: "Both numbers cannot be zero",
      });
      setResult("");
      return;
    }
    
    // Calculate GCD
    const gcd = calculateGCD(numA, numB);
    setResult(`GCD of ${numA} and ${numB} is ${gcd}`);
    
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
      <Form.TextField 
        id="inputA" 
        title="First Number" 
        placeholder="Enter an integer" 
        defaultValue={firstNumber}
      />
      <Form.TextField 
        id="inputB" 
        title="Second Number" 
        placeholder="Enter an integer" 
        defaultValue={secondNumber}
      />
      {result && (
        <>
          <Form.Separator />
          <Form.Description text={result} />
        </>
      )}
    </Form>
  );
}
