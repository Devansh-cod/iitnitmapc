import MapView from '../MapView';

const sampleInstitutes = [
  {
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
  },
  {
    id: "IITM",
    short: "IITM",
    name: "Indian Institute of Technology Madras",
    type: "IIT" as const,
    lat: 13.0132,
    lon: 80.2327,
    nirf: 1,
    cse_open: 1,
    cse_close: 171,
    location: "Chennai, Tamil Nadu"
  },
  {
    id: "NITT",
    short: "NITT",
    name: "National Institute of Technology Tiruchirappalli",
    type: "NIT" as const,
    lat: 10.745,
    lon: 78.8496,
    nirf: 9,
    cse_open: 1,
    cse_close: 2500,
    location: "Tiruchirappalli, Tamil Nadu"
  }
];

export default function MapViewExample() {
  return (
    <div className="h-screen w-full">
      <MapView 
        institutes={sampleInstitutes}
        onInstituteClick={(inst) => console.log('Clicked:', inst.name)}
        isDarkMode={false}
        filters={{ type: 'all', cutoffRange: [1, 60000] }}
      />
    </div>
  );
}
