import React, { useEffect } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { useMapStore } from '../store/useMapStore';
import MapFilters from './MapFilters';
import ClusteredMarkers from './ClusteredMarkers';

// Crucial Leaflet CSS import
import 'leaflet/dist/leaflet.css';

export default function DigitalTwinMap() {
  const { 
    subscribeToReports, 
    getFilteredReports, 
    selectedReport, 
    setSelectedReport,
    isLoading 
  } = useMapStore();

  useEffect(() => {
    const unsubscribe = subscribeToReports();
    return () => unsubscribe();
  }, [subscribeToReports]);

  const filteredReports = getFilteredReports();

  // Baseline center coordinate
  const defaultCenter = [28.0229, 73.3119]; 

  if (isLoading) {
    return (
      <div className="w-full h-full min-h-[450px] flex items-center justify-center bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-slate-500 font-medium">Initializing Digital Twin...</p>
        </div>
      </div>
    );
  }

  return (
  <div className="h-[450px] w-full rounded-xl overflow-hidden">
    <MapContainer
  center={[28.0229, 73.3119]}
  zoom={13}
  style={{ height: "100%", width: "100%" }}
>
  <TileLayer
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    attribution="&copy; OpenStreetMap contributors"
  />

  <ClusteredMarkers
    reports={filteredReports}
    selectedReport={selectedReport}
    onSelectReport={setSelectedReport}
  />
</MapContainer>
  </div>
);
}