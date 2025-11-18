import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';

export default function ToDoForm({ addTask } : { addTask: any}) {
  const [taskText, setTaskText] = useState<string>('');

  const handleAddTask = () => {
    addTask(taskText);
    setTaskText(''); // Clear input after adding
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        onChangeText={(text) => setTaskText(text)}
        value={taskText}
      />
      <Button title="Add Task" onPress={handleAddTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 10,
    backgroundColor: '#fff',
  },
});
