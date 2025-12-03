export default async function createMatrixEffect(containerId, density = 200) {
    const matrixContainer = document.getElementById(containerId);
    if (!matrixContainer) return;
  
    if (navigator.getBattery) {
      const battery = await navigator.getBattery();
      if (battery.saveBattery || battery.level < 0.1) {
        console.log("Batterijbesparingsmodus actief. Animatie wordt overgeslagen.");
        return;
      }
    }
  
    if (navigator.connection) {
      const connection = navigator.connection;
      if (connection.saveData || ["slow-2g", "2g"].includes(connection.effectiveType)) {
        console.log("Langzaam internet gedetecteerd. Animatie wordt overgeslagen.");
        return;
      }
    }
  
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      console.log("Voorkeur voor verminderde beweging gedetecteerd. Animatie wordt overgeslagen.");
      return;
    }
  
    const numbers = [];
    matrixContainer.innerHTML = "";
  
    for (let i = 0; i < density; i++) {
      const number = document.createElement("span");
      number.classList.add("number");
      number.textContent = Math.random() > 0.8 ? "" : Math.floor(Math.random() * 2);
      matrixContainer.appendChild(number);
      numbers.push(number);
    }
  
    const intervalId = setInterval(() => {
      numbers.forEach((number, index) => {
        if (Math.random() > 0.9) {
          number.textContent = "";
        } else {
          number.textContent = Math.floor(Math.random() * 2);
        }
  
        if (Math.random() > 0.95) {
          number.remove();
          numbers.splice(index, 1);
          const newNumber = document.createElement("span");
          newNumber.classList.add("number");
          newNumber.textContent = Math.random() > 0.8 ? "" : Math.floor(Math.random() * 2);
          matrixContainer.appendChild(newNumber);
          numbers.push(newNumber);
        }
      });
    }, 2000);
  
    return intervalId; // Retourneer de interval-ID
  }
  