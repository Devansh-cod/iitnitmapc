import InfoCard from '../InfoCard';

const sampleInstitute = {
  id: "IITB",
  short: "IITB",
  name: "Indian Institute of Technology Bombay",
  type: "IIT" as const,
  lat: 19.1239,
  lon: 72.9094,
  nirf: 3,
  cse_open: 1,
  cse_close: 66,
  location: "Mumbai, Maharashtra"
};

export default function InfoCardExample() {
  return (
    <div className="min-h-screen bg-background p-4">
      <InfoCard 
        institute={sampleInstitute}
        onClose={() => console.log('Close clicked')}
      />
    </div>
  );
}
