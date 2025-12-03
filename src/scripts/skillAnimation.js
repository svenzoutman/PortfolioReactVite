// skillsAnimation.js
export const checkConditions = async () => {
    console.log("Controleer condities...");
  
    // Controleer batterijbesparingsmodus
    if ('getBattery' in navigator) {
      try {
        const battery = await navigator.getBattery();
        if (battery.saveBattery || battery.level < 0.2) {
          console.log("Batterijbesparingsmodus actief of batterijniveau laag (< 20%). Animatie wordt overgeslagen.");
          return false; 
        }
      } catch (error) {
        console.log("Fout bij het controleren van de batterijstatus:", error);
        return false;
      }
    } else {
      console.log("Batterijstatus is niet beschikbaar in deze browser.");
    }
  
    // Controleer langzaam internet
    if (navigator.connection) {
      const connection = navigator.connection;
      console.log("Netwerkcondities:", connection.effectiveType);
      if (connection.saveData || ['slow-2g', '2g'].includes(connection.effectiveType)) {
        console.log("Langzaam internet gedetecteerd of data saving mode aan. Animatie wordt overgeslagen.");
        return false;
      }
    } else {
      console.log("Netwerkverbinding is niet beschikbaar voor deze browser.");
    }
  
    // Controleer voorkeur voor 'reduce motion'
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      console.log("Voorkeur voor verminderde beweging gedetecteerd. Animatie wordt overgeslagen.");
      return false; // Stop de animatie als de gebruiker beweging heeft uitgeschakeld
    }
  
    console.log("Alle condities zijn ok. Animatie kan starten.");
    return true; 
  };
  
  export const setupScrollAnimation = async (frontEndRef, backEndRef, designRef) => {
    let frontEndInterval, backEndInterval, designInterval;
  
    // Stop de animatie door de intervallen te wissen
    const stopAnimation = () => {
      console.log("Animatie wordt gestopt.");
      clearInterval(frontEndInterval);
      clearInterval(backEndInterval);
      clearInterval(designInterval);
      frontEndInterval = backEndInterval = designInterval = null;
    };
  
    // Functie om de lijst te verschuiven
    const scrollList = (listRef) => {
      const list = listRef.current;
      const totalWidth = list.scrollWidth;
      const listItemWidth = list.children[0].clientWidth;
  
      console.log(`Scrolling lijst. Totale breedte: ${totalWidth}, Breedte van item: ${listItemWidth}, Huidige scroll positie: ${list.scrollLeft}`);
  
      if (list.scrollLeft >= totalWidth / 2) {
        list.scrollLeft = 0; // Reset de scroll als het het midden heeft bereikt
      } else {
        list.scrollLeft += listItemWidth; // Verschuif de lijst
      }
    };
  
    // Start de animatie voor een sectie
    const startAnimation = (targetRef) => {
      if (targetRef === frontEndRef.current && !frontEndInterval) {
        frontEndInterval = setInterval(() => scrollList(frontEndRef), 100);
      }
      if (targetRef === backEndRef.current && !backEndInterval) {
        backEndInterval = setInterval(() => scrollList(backEndRef), 100);
      }
      if (targetRef === designRef.current && !designInterval) {
        designInterval = setInterval(() => scrollList(designRef), 100);
      }
    };
  
    // Controleer de systeemcondities voordat de animatie start
    const conditionsAreMet = await checkConditions();
    if (!conditionsAreMet) {
      console.log("Animatie kan niet starten vanwege ongunstige condities.");
      stopAnimation(); // Stop de animatie als de condities niet goed zijn
      return { startAnimation: () => {}, stopAnimation }; // Retourneer altijd een object
    }
  
    // Start de animatie als alle condities goed zijn
    console.log("Animatie kan starten.");
    startAnimation(frontEndRef);
    startAnimation(backEndRef);
    startAnimation(designRef);
  
    // Retourneer altijd de functies, zelfs als de animatie niet start
    return { startAnimation, stopAnimation };
  };
  