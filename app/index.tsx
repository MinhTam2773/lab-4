import ToDoForm from '@/components/TodoForm';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState<string[]>([]);

  // Function to add new task (passed to child)
  const addTask = (taskText: string) => {
    // Optional Enhancements:
    if (!taskText.trim()) return; // prevent empty input
    if (tasks.includes(taskText.trim())) return; // prevent duplicates

    setTasks([...tasks, taskText.trim()]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 ToDo List</Text>

      {/* Form to Add New Tasks */}
      <ToDoForm addTask={addTask} />

      {/* Display Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.task}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  task: {
    fontSize: 18,
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 4,
    borderRadius: 8,
  },
});
