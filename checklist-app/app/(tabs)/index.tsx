import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';

import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

  // Adicionar tarefa
  function addTask() {
    const title = task.trim();

    if (title === '') {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask('');
  }

  // Marcar como concluída
  function toggleTask(id: number) {
    const updatedTasks = tasks.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          completed: !item.completed,
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  }

  // Excluir tarefa
  function deleteTask(id: number) {
    const updatedTasks = tasks.filter((item) => item.id !== id);

    setTasks(updatedTasks);
  }

  // Alterar tarefa
  function updateTask(id: number, title: string) {
    const updatedTasks = tasks.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          title: title,
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Cabeçalho */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Minha Checklist</Text>
          <Text style={styles.subtitle}>
            Organize suas tarefas
          </Text>
        </View>

        <View style={styles.counter}>
          <Text style={styles.counterNumber}>
            {tasks.length}
          </Text>
          <Text style={styles.counterText}>
            tarefas
          </Text>
        </View>
      </View>

      {/* Campo para adicionar */}
      <View style={styles.addContainer}>

        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa..."
          placeholderTextColor="#999"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />

        <Pressable
          style={styles.addButton}
          onPress={addTask}
        >
          <Ionicons
            name="add"
            size={28}
            color="#fff"
          />
        </Pressable>

      </View>

      {/* Lista */}
      <View style={styles.list}>

        {tasks.length === 0 ? (

          <View style={styles.emptyContainer}>
            <Ionicons
              name="checkmark-circle-outline"
              size={60}
              color="#bbb"
            />

            <Text style={styles.emptyTitle}>
              Nenhuma tarefa
            </Text>

            <Text style={styles.emptyText}>
              Adicione uma tarefa para começar.
            </Text>
          </View>

        ) : (

          tasks.map((item) => (

            <View
              key={item.id}
              style={styles.taskContainer}
            >

              {/* Checkbox */}
              <Pressable
                style={[
                  styles.checkbox,
                  item.completed && styles.checkboxCompleted,
                ]}
                onPress={() => toggleTask(item.id)}
              >
                {item.completed && (
                  <Ionicons
                    name="checkmark"
                    size={18}
                    color="#fff"
                  />
                )}
              </Pressable>

              {/* Texto ou edição */}
              {editingTaskId === item.id ? (

                <TextInput
                  style={styles.editInput}
                  value={item.title}
                  onChangeText={(text) =>
                    updateTask(item.id, text)
                  }
                  autoFocus
                />

              ) : (

                <Text
                  style={[
                    styles.taskText,
                    item.completed && styles.completedTask,
                  ]}
                >
                  {item.title}
                </Text>

              )}

              {/* Editar / salvar */}
              <Pressable
                style={styles.actionButton}
                onPress={() => {

                  if (editingTaskId === item.id) {
                    setEditingTaskId(null);
                  } else {
                    setEditingTaskId(item.id);
                  }

                }}
              >
                <Ionicons
                  name={
                    editingTaskId === item.id
                      ? 'checkmark'
                      : 'pencil-outline'
                  }
                  size={20}
                  color="#2563eb"
                />
              </Pressable>

              {/* Excluir */}
              <Pressable
                style={styles.actionButton}
                onPress={() => deleteTask(item.id)}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color="#ef4444"
                />
              </Pressable>

            </View>

          ))

        )}

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f7fb',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  /* Cabeçalho */

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },

  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },

  counter: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
  },

  counterNumber: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  counterText: {
    color: '#fff',
    fontSize: 11,
  },

  /* Campo de adicionar */

  addContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  addButton: {
    width: 50,
    height: 50,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },

  /* Lista */

  list: {
    flex: 1,
  },

  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,

    // Sombra no iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,

    // Sombra no Android
    elevation: 2,
  },

  /* Checkbox */

  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  checkboxCompleted: {
    backgroundColor: '#2563eb',
  },

  /* Texto da tarefa */

  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },

  completedTask: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },

  /* Campo de edição */

  editInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#2563eb',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    marginRight: 8,
  },

  /* Botões editar/excluir */

  actionButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
  },

  /* Estado vazio */

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6b7280',
    marginTop: 15,
  },

  emptyText: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 5,
  },

});