import { useState } from 'react';
import { Select, MenuItem, Paper, List, ListItem } from '@mui/material';

const FloorPlan = () => {
  const [floor, setFloor] = useState('1');
  
  // Пример данных
  const rooms = {
    '1': ['101', '102', '103'],
    '2': ['201', '202', '203'],
    '3': ['301', '302', '303']
  };

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1, marginRight: '20px' }}>
        <Select
          value={floor}
          onChange={(e) => setFloor(e.target.value)}
          fullWidth
          style={{ marginBottom: '20px' }}
        >
          <MenuItem value="1">1 этаж</MenuItem>
          <MenuItem value="2">2 этаж</MenuItem>
          <MenuItem value="3">3 этаж</MenuItem>
        </Select>
        
        <Paper style={{ padding: '20px' }}>
          <h3>План этажа {floor}</h3>
          <div style={{ 
            background: '#f0f0f0', 
            height: '300px', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            Здесь будет схема этажа
          </div>
        </Paper>
      </div>
      
      <div style={{ width: '250px' }}>
        <Paper style={{ padding: '20px' }}>
          <h3>Аудитории</h3>
          <List>
            {rooms[floor].map(room => (
              <ListItem key={room} button>
                Аудитория {room}
              </ListItem>
            ))}
          </List>
        </Paper>
      </div>
    </div>
  );
};

export default FloorPlan;