import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button
} from '@mui/material';
import { Add, Search } from '@mui/icons-material';

const EquipmentList = () => {
  const [search, setSearch] = useState('');
  
  // Пример данных
  const equipment = [
    { id: 1, name: 'Компьютер 101', type: 'Компьютер', room: '201', floor: '2' },
    { id: 2, name: 'Принтер 201', type: 'Принтер', room: '202', floor: '2' },
    { id: 3, name: 'Маршрутизатор', type: 'Сетевое', room: '301', floor: '3' }
  ];

  const filteredEquipment = equipment.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.room.includes(search)
  );

  return (
    <div>
      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <TextField
          label="Поиск"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ endAdornment: <Search /> }}
          style={{ marginRight: '10px' }}
        />
        <Button variant="contained" startIcon={<Add />}>
          Добавить
        </Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Название</TableCell>
              <TableCell>Тип</TableCell>
              <TableCell>Аудитория</TableCell>
              <TableCell>Этаж</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEquipment.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.room}</TableCell>
                <TableCell>{item.floor}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default EquipmentList;