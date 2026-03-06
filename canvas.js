  const canvas = document.getElementById("reportCanvas");
    const ctx = canvas.getContext("2d");

    // 1. Title
    ctx.font = "24px Arial";
    ctx.fillStyle = "blue";
    ctx.fillText("Patient Statistics", 50, 40);

    // 2. Rectangles for charts
    ctx.fillStyle = "#64b5f6"; // blue
    ctx.fillRect(50, 80, 100, 150); // Dept 1

    ctx.fillStyle = "#81c784"; // green
    ctx.fillRect(200, 80, 100, 100); // Dept 2

    ctx.fillStyle = "#e57373"; // red
    ctx.fillRect(350, 80, 100, 200); // Dept 3

    ctx.fillStyle = "#ffb74d"; // orange
    ctx.fillRect(500, 80, 100, 120); // Dept 4

    // 3. Circles for patient status
    // Example: healthy patients
    ctx.fillStyle = "#4caf50"; // green
    ctx.beginPath();
    ctx.arc(150, 300, 20, 0, 2 * Math.PI);
    ctx.fill();

    // Example: critical patients
    ctx.fillStyle = "#f44336"; // red
    ctx.beginPath();
    ctx.arc(300, 300, 20, 0, 2 * Math.PI);
    ctx.fill();

    // Example: discharged patients
    ctx.fillStyle = "#2196f3"; // blue
    ctx.beginPath();
    ctx.arc(450, 300, 20, 0, 2 * Math.PI);
    ctx.fill();
    

    // Labels for circles
    ctx.fillStyle = "black";
    ctx.font = "16px Arial";
    ctx.fillText("Healthy", 130, 350);
    ctx.fillText("Critical", 280, 350);
    ctx.fillText("Discharged", 420, 350);