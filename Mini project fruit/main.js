function analyze() {
  let username = document.getElementById("username").value;
  let userNumber = parseInt(document.getElementById("userNumber").value);
  let sentence = document.getElementById("sentence").value;
  let fruits = [
    document.getElementById("fruit1").value,
    document.getElementById("fruit2").value,
    document.getElementById("fruit3").value
  ];

  let output = "";

  // 1. Variables & Constant Arithmetic
  const baseNumber = 10;
  output += `<h3>1. Variables & Constant Arithmetic</h3>`;
  output += `<p>Base Number: ${baseNumber}</p>`;
  output += `<p>Sum: ${baseNumber + userNumber}</p>`;
  output += `<p>Difference: ${baseNumber - userNumber}</p>`;
  output += `<p>Product: ${baseNumber * userNumber}</p>`;
  output += `<p>Quotient: ${(baseNumber / userNumber).toFixed(2)}</p>`;

  // 2. String & String Methods
  output += `<h3>2. String & String Methods</h3>`;
  output += `<p>Original Sentence: "${sentence}"</p>`;
  output += `<p>Uppercase: ${sentence.toUpperCase()}</p>`;
  output += `<p>Lowercase: ${sentence.toLowerCase()}</p>`;

  // 3. If Statement & Ternary Operator
  output += `<h3>3. If Statement & Ternary Operator</h3>`;
  if (userNumber >= 0) {
    output += `<p>If Statement: ${userNumber} is Positive</p>`;
  } else {
    output += `<p>If Statement: ${userNumber} is Negative</p>`;
  }
  output += `<p>Ternary Operator: ${userNumber >= 0 ? "Positive" : "Negative"}</p>`;

  // 4. Loops
  output += `<h3>4. Loops</h3>`;
  output += `<p>For Loop (1 to ${userNumber}): `;
  for (let i = 1; i <= userNumber; i++) {
    output += i + " ";
  }
  output += `</p>`;
  output += `<p>While Loop (countdown from 5): `;
  let count = 5;
  while (count > 0) {
    output += count + " ";
    count--;
  }
  output += `</p>`;

  // 5. Functions & Arrays
  function greetUsername(name) {
    return `Hello ${name}!`;
  }
  output += `<h3>5. Functions & Arrays</h3>`;
  output += `<p>${greetUsername(username)}</p>`;
  output += `<p>Your favorite fruits are: ${fruits.join(", ")}</p>`;

  document.getElementById("result").innerHTML = output;
}
