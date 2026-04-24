function showMessage() {
  document.getElementById("msg").innerText = "🎉 JS works on Vercel!";
}

function greet() {
  const name = document.querySelector("input").value;
  document.getElementById("greetMsg").innerText = "Hello " + name + " 👋";
}