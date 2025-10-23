const API_BASE_URL = 'http://localhost:8080/api';

export const equipmentService = {
  async getAllEquipment() {
    const response = await fetch(`${API_BASE_URL}/equipment`, {
        method: 'GET'
    });
    if (!response.ok) {
      throw new Error('Ошибка при получении оборудования');
    }
    return response.json();
  },

  async createEquipment(equipmentData) {
    const response = await fetch(`${API_BASE_URL}/equipment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(equipmentData),
    });
    if (!response.ok) {
      throw new Error('Ошибка при создании оборудования');
    }
    return response.json();
  }
};