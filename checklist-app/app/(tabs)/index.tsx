import React, { useState } from 'react';
import { Button, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    const text = task.trim();
    if (!text) return;

    setTasks([...tasks, text]);
    setTask('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Checklist</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        value={task}
        onChangeText={setTask}
      />
      <Button title="Adicionar" onPress={addTask} />

      <View style={styles.list}>
        {tasks.map((item, index) => (
          <Text key={index} style={styles.task}>
            • {item}
          </Text>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  list: {
    marginTop: 20,
  },
  task: {
    fontSize: 16,
    marginBottom: 10,
  },
});
