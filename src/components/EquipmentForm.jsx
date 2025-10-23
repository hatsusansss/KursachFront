import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Paper } from '@mui/material';

const EquipmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    room: '',
    floor: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <Paper style={{ padding: '20px', maxWidth: '500px' }}>
      <h2>Добавить оборудование</h2>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Название"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <FormControl fullWidth margin="normal">
          <InputLabel>Тип оборудования</InputLabel>
          <Select
            name="type"
            value={formData.type}
            label="Тип оборудования"
            onChange={handleChange}
            required>
            <MenuItem value="Компьютер">Компьютер</MenuItem>
            <MenuItem value="Принтер">Принтер</MenuItem>
            <MenuItem value="Маршрутизатор">Маршрутизатор</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Аудитория"
          name="room"
          value={formData.room}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          label="Этаж"
          name="floor"
          type="number"
          value={formData.floor}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <Button type="submit" variant="contained" style={{ marginTop: '20px' }}>
          Сохранить
        </Button>
      </form>
    </Paper>
  );
};

export default EquipmentForm;
