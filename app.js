function multiply(a, b) {
  return a + b;   // ❌ BUG: should multiply, but addition used
}

console.log(multiply(5, 3));