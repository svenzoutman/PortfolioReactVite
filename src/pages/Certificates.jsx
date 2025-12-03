import certificateData from '../data/certificateData';
import CertificateCard from '../components/CertificateCard';

const Certificates = () => {
  return (
    <div className="certificates">
      <div className="container">
        <h2>Mijn Certificaten</h2>
        <ul className="certificates-grid">
          {certificateData.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Certificates;
