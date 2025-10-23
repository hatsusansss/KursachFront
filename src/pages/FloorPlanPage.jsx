import { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Tabs, 
  Tab, 
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  Chip,
  Button
} from '@mui/material';
import { 
  MeetingRoom, 
  Computer, 
  Print, 
  Router,
  Home as FloorIcon
} from '@mui/icons-material';

const FloorPlanPage = () => {
  const [currentFloor, setCurrentFloor] = useState('2');
  
  const floorData = {
    '2': {
      name: "2 этаж",
      rooms: ['290', '291', '292', '297', '298', '299'].map(room => ({
        id: room,
        name: `Аудитория ${room}`,
        equipment: [
          { id: `${room}-1`, name: "ПК преподавателя", type: "Компьютер" },
          ...Array.from({ length: 8 }, (_, i) => ({
            id: `${room}-${i+2}`,
            name: `ПК ученика ${i+1}`,
            type: "Компьютер"
          })),
          { id: `${room}-10`, name: "Маршрутизатор D-Link", type: "Маршрутизатор" },
          { id: `${room}-11`, name: "Принтер HP LaserJet", type: "Принтер" },
          { id: `${room}-12`, name: "Принтер Canon", type: "Принтер" }
        ]
      }))
    },
    '3': {
      name: "3 этаж",
      rooms: ['377', '385', '390', '391', '392', '393'].map(room => ({
        id: room,
        name: `Аудитория ${room}`,
        equipment: [
          { id: `${room}-1`, name: "ПК преподавателя", type: "Компьютер" },
          ...Array.from({ length: 8 }, (_, i) => ({
            id: `${room}-${i+2}`,
            name: `ПК ученика ${i+1}`,
            type: "Компьютер"
          })),
          { id: `${room}-10`, name: "Маршрутизатор Cisco", type: "Маршрутизатор" },
          { id: `${room}-11`, name: "Принтер Xerox", type: "Принтер" },
          { id: `${room}-12`, name: "Роутер TP-Link", type: "Роутер" }
        ]
      }))
    },
    '4': {
      name: "4 этаж",
      rooms: ['477', '478', '489'].map(room => ({
        id: room,
        name: `Аудитория ${room}`,
        equipment: [
          { id: `${room}-1`, name: "ПК преподавателя", type: "Компьютер" },
          ...Array.from({ length: 8 }, (_, i) => ({
            id: `${room}-${i+2}`,
            name: `ПК ученика ${i+1}`,
            type: "Компьютер"
          })),
          { id: `${room}-10`, name: "Маршрутизатор MikroTik", type: "Маршрутизатор" },
          { id: `${room}-11`, name: "Принтер Brother", type: "Принтер" },
          { id: `${room}-12`, name: "МФУ Epson", type: "МФУ" }
        ]
      }))
    }
  };

  const getEquipmentIcon = (type) => {
    switch(type) {
      case 'Компьютер': return <Computer />;
      case 'Принтер': return <Print />;
      case 'МФУ': return <Print />;
      case 'Маршрутизатор': return <Router />;
      case 'Роутер': return <Router />;
      default: return <Computer />;
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom>
        План помещений
      </Typography>
      
      <Paper elevation={3} sx={{ mb: 3, borderRadius: '12px' }}>
        <Tabs 
          value={currentFloor} 
          onChange={(e, newValue) => setCurrentFloor(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': { py: 2, fontSize: '1rem' },
            '& .Mui-selected': { color: '#5d4037', fontWeight: 'bold' }
          }}
        >
          {['2', '3', '4'].map(floor => (
            <Tab 
              key={floor} 
              label={`${floor} этаж`} 
              value={floor}
              icon={<FloorIcon />}
              iconPosition="start"
            />
          ))}
        </Tabs>
      </Paper>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', lg: 'row' } }}>
        <Box sx={{ flex: 2 }}>
          <Paper elevation={3} sx={{ p: 3, height: '500px', borderRadius: '12px' }}>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <FloorIcon color="action" sx={{ mr: 1 }} />
              {floorData[currentFloor].name}
            </Typography>
            <Box sx={{ 
              height: '400px', 
              background: '#f5f5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <Box sx={{ 
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: `linear-gradient(45deg, #efebe9 0%, #d7ccc8 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
              }}>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  План {currentFloor} этажа
                </Typography>
                <Typography color="text.secondary">
                  {floorData[currentFloor].rooms.length} аудиторий
                </Typography>
              </Box>
              
              {floorData[currentFloor].rooms.map((room, index) => {
                const positions = [
                  { top: '20%', left: '30%' },
                  { top: '60%', left: '20%' },
                  { top: '40%', left: '70%' },
                  { top: '75%', left: '60%' },
                  { top: '30%', left: '50%' },
                  { top: '80%', left: '40%' }
                ];
                const pos = positions[index % positions.length];
                
                return (
                  <Button
                    key={room.id}
                    variant="contained"
                    startIcon={<MeetingRoom />}
                    sx={{
                      position: 'absolute',
                      ...pos,
                      transform: 'translate(-50%, -50%)',
                      backgroundColor: '#5d4037',
                      '&:hover': { backgroundColor: '#3e2723' }
                    }}
                  >
                    {room.name}
                  </Button>
                );
              })}
            </Box>
          </Paper>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Paper elevation={3} sx={{ p: 3, height: '500px', borderRadius: '12px', overflow: 'auto' }}>
            <Typography variant="h5" gutterBottom>
              Помещения на этаже
            </Typography>
            <List>
              {floorData[currentFloor].rooms.map((room) => (
                <div key={room.id}>
                  <ListItem alignItems="flex-start" sx={{ py: 2 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#5d4037' }}>
                        <MeetingRoom />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={room.name}
                      secondary={
                        <Chip 
                          label={`${room.equipment.length} устройств`}
                          size="small"
                          sx={{ mt: 0.5 }}
                        />
                      }
                    />
                  </ListItem>
                  <List component="div" disablePadding>
                    {room.equipment.map((item) => (
                      <ListItem key={item.id} sx={{ pl: 6, py: 1 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ 
                            width: 32, 
                            height: 32,
                            bgcolor: 'background.default'
                          }}>
                            {getEquipmentIcon(item.type)}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={item.name}
                          secondary={item.type}
                        />
                      </ListItem>
                    ))}
                  </List>
                  <Divider variant="inset" component="li" sx={{ my: 1 }} />
                </div>
              ))}
            </List>
          </Paper>
        </Box>
      </Box>
    </Container>
  );
};

export default FloorPlanPage;