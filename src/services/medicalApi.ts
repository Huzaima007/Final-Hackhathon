// Medical Data API Integration
// Configure your medical data API endpoint and credentials

const MEDICAL_API_BASE_URL = import.meta.env.VITE_MEDICAL_API_URL || 'https://api.example-medical.com';
const MEDICAL_API_KEY = import.meta.env.VITE_MEDICAL_API_KEY || '';

export interface HealthRecord {
  id: string;
  date: string;
  type: 'lab_result' | 'vitals' | 'prescription' | 'report';
  data: Record<string, any>;
}

export interface VitalSigns {
  bloodPressure?: string;
  heartRate?: number;
  temperature?: number;
  oxygenSaturation?: number;
  weight?: number;
}

export const medicalApi = {
  // Fetch patient health records
  async getHealthRecords(patientId: string): Promise<HealthRecord[]> {
    try {
      const response = await fetch(`${MEDICAL_API_BASE_URL}/records/${patientId}`, {
        headers: {
          'Authorization': `Bearer ${MEDICAL_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch health records');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Medical API Error:', error);
      throw error;
    }
  },

  // Submit vital signs
  async submitVitals(patientId: string, vitals: VitalSigns): Promise<void> {
    try {
      const response = await fetch(`${MEDICAL_API_BASE_URL}/vitals/${patientId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${MEDICAL_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vitals),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit vitals');
      }
    } catch (error) {
      console.error('Medical API Error:', error);
      throw error;
    }
  },

  // Upload medical document
  async uploadDocument(patientId: string, file: File): Promise<string> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('patientId', patientId);
      
      const response = await fetch(`${MEDICAL_API_BASE_URL}/documents`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${MEDICAL_API_KEY}`,
        },
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to upload document');
      }
      
      const data = await response.json();
      return data.documentId;
    } catch (error) {
      console.error('Medical API Error:', error);
      throw error;
    }
  },
};
