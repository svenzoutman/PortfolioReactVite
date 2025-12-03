export const handleMouseMove = (e, imageRef, setZoomPosition, setLensStyle) => {
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // X-coördinaat binnen de afbeelding
    const y = e.clientY - rect.top; // Y-coördinaat binnen de afbeelding
  
    const position = {
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    };
    setZoomPosition(position);
  
    const lensStyle = {
      top: `${y}px`,
      left: `${x}px`,
      display: 'block',
      transform: 'translate(-50%, -50%)', // Zorg dat de lens gecentreerd blijft
    };
    setLensStyle(lensStyle);
  };
  
  export const handleMouseEnter = (setZoomVisible) => {
    setZoomVisible(true);
  };
  
  export const handleMouseLeave = (setZoomVisible, setLensStyle) => {
    setZoomVisible(false);
    setLensStyle({ display: 'none' }); // Verberg de lens
  };
  