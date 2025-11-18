import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Destructure the tasks prop
export default function ToDoList({ tasks } : {tasks : string[]}) {
  return (
    <View>
      {tasks.map((task, index) => (
        <Text key={index} style={styles.task}>
          • {task}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  task: {
    fontSize: 18,
    color: 'gray', // Incomplete task style
    marginBottom: 8,
  },
});
