import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('')

  const addTask = () => {
    if (!taskText.trim()) {
      alert("No user input")
      return;
    }
    const newTask = {
      id: Date.now().toString(),
      text: taskText,
      done: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  return (
    <View style={styles.container}>
      <Text>To Do List</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter new task"
        value={taskText}
        onChangeText={setTaskText}
      />
      <Button title="Add New Task" onPress={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text
              style={[styles.taskText, item.done && styles.taskTextDone]}
              onPress={() => toggleTask(item.id)}
            >
              {item.text}
            </Text>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteButton}>Delete Task</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  input: { borderColor: '#ccc', borderWidth: 1, padding: 8, marginVertical: 10, borderRadius: 5 },
  taskItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  taskText: { flex: 1, fontSize: 16 },
  taskTextDone: { textDecorationLine: 'line-through', color: '#888' },
  deleteButton: { marginLeft: 10, color: 'red' },
});