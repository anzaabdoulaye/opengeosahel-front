// app/services/spatialService.ts
import api from '@/lib/api';

// Récupérer les régions en GeoJSON depuis Spring Boot/PostGIS
export const getRegions = async () => {
  const response = await api.get('/spatial/units?level=REGION');
  return response.data;
};

// Uploader un raster : Spring Boot le validera puis l'enverra à FastAPI
export const uploadRasterFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/spatial/rasters/upload-analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};