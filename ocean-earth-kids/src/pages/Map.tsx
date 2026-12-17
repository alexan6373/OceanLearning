import '../styles/Map.css';
import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';

// Approximate regions from Canadian recovery strategies and species assessments.
export const locations = [
    {
        name: 'Southern Resident killer whale',
        region: 'Strait of Georgia',
        icon: '🐋',
        position: { lat: 49.1, lng: -123.6 },
        source: 'https://wildlife-species.canada.ca/species-risk-registry/virtual_sara/files/plans/Rs-ResidentKillerWhale-v00-2018Aug-Eng.pdf',
    },
    {
        name: 'Pacific basking shark',
        region: 'Clayoquot Sound (historical range)',
        icon: '🦈',
        position: { lat: 49.2, lng: -126.1 },
        source: 'https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/basking-shark-pacific/chapter-9.html',
    },
    {
        name: 'Pacific leatherback sea turtle',
        region: 'Waters off Gwaii Haanas',
        icon: '🐢',
        position: { lat: 52.4, lng: -131.2 },
        source: 'https://parks.canada.ca/nature/science/especes-species/voyageurs-travellers',
    },
];

export function AnimalMap() {
    const [selected, setSelected] = useState<typeof locations[number] | null>(null);

    return (
        <section className="coast" aria-labelledby="coast-title">
            <h1 id="coast-title">Endangered Marine Animals of British Columbia</h1>
            <APIProvider apiKey={import.meta.env.VITE_MAPS_API}>
                <Map
                    defaultBounds={{ north: 53, south: 48.4, west: -132.3, east: -122.5 }}
                    mapId={import.meta.env.VITE_MAP_ID || 'DEMO_MAP_ID'}
                    disableDefaultUI
                    zoomControl
                    onClick={() => setSelected(null)}
                >
                    {locations.map(animal => (
                        <AdvancedMarker key={animal.name} position={animal.position}
                            title={animal.name} onClick={() => setSelected(animal)}>
                            <span className="animal-pin" aria-hidden="true">{animal.icon}</span>
                        </AdvancedMarker>
                    ))}
                    {selected && (
                        <InfoWindow position={selected.position} pixelOffset={[0, -46]}
                            headerContent={<strong>{selected.name}</strong>}
                            onClose={() => setSelected(null)}>
                            <p>{selected.region}</p>
                            <p>Endangered in Canada · Approximate range</p>
                            <a href={selected.source} target="_blank" rel="noreferrer">Learn more</a>
                        </InfoWindow>
                    )}
                </Map>
            </APIProvider>
        </section>
    );
}
