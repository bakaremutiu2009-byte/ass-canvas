const canvas = document.querySelector("#myCanvas");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "green";
ctx.fillRect(200, 250, 200, 150);
ctx.beginPath();
ctx.moveTo(200, 250);  
ctx.lineTo(300, 180); 
ctx.lineTo(400, 250);
ctx.closePath();
ctx.fillStyle = "darkred";
ctx.fill();

ctx.fillStyle = "darkbrown";
ctx.fillRect(275, 320, 50, 80);

ctx.fillStyle = "lightblue";
ctx.fillRect(230, 280, 40, 40);  
ctx.fillRect(330, 280, 40, 40); 




// // let x = 50;
// let y = 50;
// // let speedX = 5;
// let speedY = 5;
// let radius = 25;

// function animate() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
    
//     // Draw ball (circle)
//     ctx.beginPath();
//     ctx.arc(50, y, radius, 0, 2 * Math.PI);
//     ctx.fillStyle = "red";
//     ctx.fill();
//     y += speedY;
    
//     if (y + radius >= canvas.height || y - radius <= 0) {
//         speedY = -speedY;
//     }
    
//     requestAnimationFrame(animate);
// }
// animate();
