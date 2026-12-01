import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Button } from 'react-native';
import { Task } from '../types/Todo';

interface RowProps {
  item: Task;
  onPress: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function Row({ item, onPress, onRemove }: RowProps) {
  return (
    <View style={styles.rowContainer}>
      <TouchableOpacity
        style={styles.rowFront}
        onPress={() => onPress(item.id)}
      >
        <Text
          style={[
            styles.text,
            item.completed && styles.completedText,
          ]}
        >
          {item.name}
        </Text>
      </TouchableOpacity>

      <Button
        title="Delete"
        color="red"
        onPress={() => onRemove(item.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowFront: {
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderColor: '#eee',
    padding: 16,
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: 'black',
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
});