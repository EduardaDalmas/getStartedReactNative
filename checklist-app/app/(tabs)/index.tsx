import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type Task = {
  id: number;
  title: string;
  done: boolean;
};

const initialTasks: Task[] = [
  { id: 1, title: 'Estudar React Native', done: false },
  { id: 2, title: 'Criar a tela do checklist', done: true },
];

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState('');

  const completedCount = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);

  const addTask = () => {
    const title = newTask.trim();

    if (!title) {
      return;
    }

    setTasks((current) => [...current, { id: Date.now(), title, done: false }]);
    setNewTask('');
  };

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const removeTask = (id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checklist de atividades</Text>
      <Text style={styles.subtitle}>
        {completedCount} de {tasks.length} concluídas
      </Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Nova atividade"
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
        />
        <Pressable style={styles.button} onPress={addTask}>
          <Text style={styles.buttonText}>Adicionar</Text>
        </Pressable>
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma atividade cadastrada.</Text>
      ) : (
        tasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <Pressable style={styles.taskContent} onPress={() => toggleTask(task.id)}>
              <View style={[styles.checkbox, task.done && styles.checkboxChecked]} />
              <Text style={[styles.taskText, task.done && styles.taskTextDone]}>{task.title}</Text>
            </Pressable>

            <Pressable onPress={() => removeTask(task.id)}>
              <Text style={styles.removeText}>Excluir</Text>
            </Pressable>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f5f7fb',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  emptyText: {
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 24,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  taskContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#94a3b8',
  },
  checkboxChecked: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  taskText: {
    fontSize: 16,
    color: '#111827',
    flexShrink: 1,
  },
  taskTextDone: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  removeText: {
    color: '#ef4444',
    fontWeight: '600',
    marginLeft: 8,
  },
});
