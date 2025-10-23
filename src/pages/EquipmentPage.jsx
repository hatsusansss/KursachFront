import { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from '@mui/material';
import { 
  Search, 
  Add,
  Computer,
  Print,
  Router,
  MeetingRoom
} from '@mui/icons-material';
import { equipmentService } from '../services/equipmentService';

const EquipmentPage = () => {
  const [equipmentData, setEquipmentData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [newEquipment, setNewEquipment] = useState({
    name: '',
    type: 'Компьютер',
    room: '',
    floor: '2',
    status: 'active',
    manufacturer: '',
    model: '',
    os: '',
    osVersion: '',
    lastUpdate: ''
  });

  const equipmentTypes = [
    'Компьютер',
    'Ноутбук',
    'Моноблок',
    'Сервер',
    'Принтер',
    'МФУ',
    'Маршрутизатор',
    'Точка доступа'
  ];

  const generateEquipmentData = async () => {
    try {
      const apiData = await equipmentService.getAllEquipment();

      if (apiData && apiData.length > 0) {
        console.log('Данные загружены с API:', apiData.length, 'записей');
        console.log(apiData)
        return Array.from(apiData);
      }
      
      console.log('API вернуло пустой массив');
      return [];
    } catch(error) {
      console.error('Ошибка при загрузке данных с API:', error);
      return[];
    }
  };


  const filteredEquipment = equipmentData.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.room.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.floor.includes(searchTerm) ||
    item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddEquipment = async() => {
    try {
      const equipmentToCreate = {
        name: newEquipment.name,
        type: newEquipment.type,
        room: newEquipment.room,
        floor: newEquipment.floor,
        status: newEquipment.status,
        manufacturer: newEquipment.manufacturer,
        model: newEquipment.model,
        os: newEquipment.os,
        osVersion: newEquipment.osVersion,
        lastUpdate: newEquipment.lastUpdate || new Date().toISOString().split('T')[0]
      }

      const createEquipment = await equipmentService.createEquipment(equipmentToCreate);

      setEquipmentData(prev => [...prev, createEquipment]);
      setOpenDialog(false)

      setNewEquipment({ 
        name: '', 
        type: 'Компьютер', 
        room: '', 
        floor: '2', 
        status: 'active',
        manufacturer: '',
        model: '',
        os: '',
        osVersion: '',
        lastUpdate: ''
      });

    } catch(error) {
        console.error('Ошибка при добавлении оборудования:', error);
      
        alert('Не удалось добавить оборудование. Проверьте подключение к серверу.');
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await generateEquipmentData();
      setEquipmentData(data);
    };

    fetchData();
  }, []);

  const getTypeIcon = (type) => {
    switch(type) {
      case 'Компьютер': return <Computer />;
      case 'Ноутбук': return <Computer />;
      case 'Моноблок': return <Computer />;
      case 'Сервер': return <Computer />;
      case 'Принтер': return <Print />;
      case 'МФУ': return <Print />;
      case 'Маршрутизатор': return <Router />;
      case 'Точка доступа': return <Router />;
      default: return <Computer />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'success';
      case 'inactive': return 'error';
      case 'maintenance': return 'warning';
      default: return 'default';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'Активно';
      case 'inactive': return 'Не активно';
      case 'maintenance': return 'На обслуживании';
      default: return 'Неизвестно';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ 
        background: 'linear-gradient(135deg, #5d4037 0%, #3e2723 100%)',
        borderRadius: '16px',
        p: 4,
        mb: 4,
        color: 'white',
        boxShadow: 3
      }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Инвентаризация оборудования
        </Typography>
        <Typography variant="subtitle1">
          Учет технических средств ВУЗа: {equipmentData.length} единиц оборудования
        </Typography>
      </Box>

      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 4,
        gap: 2,
        flexWrap: 'wrap'
      }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Поиск по названию, типу, аудитории, этажу или производителю..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <Search color="action" sx={{ mr: 1 }} />,
            sx: { 
              borderRadius: '12px',
              backgroundColor: 'background.paper',
              flex: 1,
              minWidth: '300px'
            }
          }}
        />
        <Button 
          variant="contained" 
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          sx={{
            backgroundColor: '#5d4037',
            '&:hover': { backgroundColor: '#3e2723' },
            borderRadius: '12px',
            height: '56px',
            px: 3
          }}
        >
          Добавить оборудование
        </Button>
      </Box>

      <Grid container spacing={3}>
        {filteredEquipment.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': { 
                  transform: 'translateY(-5px)',
                  boxShadow: 6
                },
                borderRadius: '12px',
                borderLeft: `4px solid ${
                  item.status === 'active' ? '#4caf50' : 
                  item.status === 'inactive' ? '#f44336' : '#ff9800'
                }`
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ 
                    bgcolor: '#5d4037', 
                    mr: 2,
                    width: 48, 
                    height: 48 
                  }}>
                    {getTypeIcon(item.type)}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="div">
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.manufacturer} {item.model}
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ mb: 1 }}>
                  <Typography variant="body2">
                    <strong>Тип:</strong> {item.type}
                  </Typography>
                  <Typography variant="body2">
                    <strong>ОС:</strong> {item.os} {item.osVersion}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Обновлено:</strong> {item.lastUpdate}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                  <Chip 
                    label={`${item.floor} этаж, ${item.room}`}
                    size="small"
                    icon={<MeetingRoom fontSize="small" />}
                  />
                  <Chip 
                    label={getStatusText(item.status)}
                    color={getStatusColor(item.status)}
                    size="small"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="md">
        <DialogTitle>Добавить новое оборудование</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                autoFocus
                margin="dense"
                label="Название оборудования"
                fullWidth
                value={newEquipment.name}
                onChange={(e) => setNewEquipment({...newEquipment, name: e.target.value})}
                required
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Тип оборудования</InputLabel>
                <Select
                  value={newEquipment.type}
                  label="Тип оборудования"
                  onChange={(e) => setNewEquipment({...newEquipment, type: e.target.value})}
                  required
                >
                  {equipmentTypes.map(type => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={6} sm={3}>
              <TextField
                label="Аудитория"
                fullWidth
                value={newEquipment.room}
                onChange={(e) => setNewEquipment({...newEquipment, room: e.target.value})}
                required
              />
            </Grid>
            
            <Grid item xs={6} sm={3}>
              <FormControl fullWidth>
                <InputLabel>Этаж</InputLabel>
                <Select
                  value={newEquipment.floor}
                  label="Этаж"
                  onChange={(e) => setNewEquipment({...newEquipment, floor: e.target.value})}
                  required
                >
                  <MenuItem value="2">2 этаж</MenuItem>
                  <MenuItem value="3">3 этаж</MenuItem>
                  <MenuItem value="4">4 этаж</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Производитель"
                fullWidth
                value={newEquipment.manufacturer}
                onChange={(e) => setNewEquipment({...newEquipment, manufacturer: e.target.value})}
                required
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Модель"
                fullWidth
                value={newEquipment.model}
                onChange={(e) => setNewEquipment({...newEquipment, model: e.target.value})}
                required
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Операционная система"
                fullWidth
                value={newEquipment.os}
                onChange={(e) => setNewEquipment({...newEquipment, os: e.target.value})}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Версия ОС"
                fullWidth
                value={newEquipment.osVersion}
                onChange={(e) => setNewEquipment({...newEquipment, osVersion: e.target.value})}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                label="Дата последнего обновления"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={newEquipment.lastUpdate}
                onChange={(e) => setNewEquipment({...newEquipment, lastUpdate: e.target.value})}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Отмена</Button>
          <Button 
            onClick={handleAddEquipment} 
            variant="contained"
            disabled={!newEquipment.name || !newEquipment.room || !newEquipment.manufacturer || !newEquipment.model}
            sx={{ backgroundColor: '#5d4037', '&:hover': { backgroundColor: '#3e2723' } }}
          >
            Добавить
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EquipmentPage;