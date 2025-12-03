import React from 'react';

const CertificateCard = ({ certificate }) => {
  return (
    <li className="certificate-card">
      <h3>{certificate.title}</h3>
      <img src={certificate.image} alt={certificate.title} className="certificate-image" />
      <p>{certificate.description}</p>
    </li>
  );
};

export default CertificateCard;
