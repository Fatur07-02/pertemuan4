import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function DashboardScreen() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [showColorOptions, setShowColorOptions] = useState(false);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => setCount(0);

  // Validasi nama sebelum masuk
  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert("Error", "Masukkan nama dulu ngab!");
      return;
    }
    setIsSubmitted(true);
  };

  const changeColorRandom = () => {
    const colors = ['#FFB6C1', '#87CEFA', '#90EE90', '#FFD700', '#DDA0DD'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  };

  const pickColor = (color: string) => {
    setBgColor(color);
    setShowColorOptions(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>

      {/* Tombol Kembali */}
      {isSubmitted && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setIsSubmitted(false)}
        >
          <Text style={styles.buttonText}>←</Text>
        </TouchableOpacity>
      )}

      {!isSubmitted ? (
        <>
          <Text style={styles.greeting}>Halo Boss</Text>

          <TextInput
            style={styles.input}
            placeholder="Siapa nama kamu..."
            value={name}
            onChangeText={setName}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>Laksanakan</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.greeting}>
            Halo, bro {name}!
          </Text>

          {/* CARD */}
          <View style={styles.card}>
            <Text style={styles.counter}>{count}</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.button, count === 0 && styles.disabledButton]} 
                onPress={decrement}
                disabled={count === 0}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={increment}>
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Reset */}
            <TouchableOpacity style={styles.resetButton} onPress={reset}>
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Tombol Ganti Warna */}
      <TouchableOpacity
        style={styles.colorToggle}
        onPress={() => setShowColorOptions(!showColorOptions)}
      >
        <Text style={styles.buttonText}>🎨</Text>
      </TouchableOpacity>

      {/* Panel Warna */}
      {showColorOptions && (
        <View style={styles.colorPanel}>
          
          <TouchableOpacity style={styles.optionButton} onPress={changeColorRandom}>
            <Text style={styles.buttonText}>Otomatis</Text>
          </TouchableOpacity>

          <View style={styles.colorChoices}>
            <TouchableOpacity style={[styles.colorBox, { backgroundColor: '#ffffff' }]} onPress={() => pickColor('#ffffff')} />
            <TouchableOpacity style={[styles.colorBox, { backgroundColor: '#FFB6C1' }]} onPress={() => pickColor('#FFB6C1')} />
            <TouchableOpacity style={[styles.colorBox, { backgroundColor: '#87CEFA' }]} onPress={() => pickColor('#87CEFA')} />
            <TouchableOpacity style={[styles.colorBox, { backgroundColor: '#90EE90' }]} onPress={() => pickColor('#90EE90')} />
            <TouchableOpacity style={[styles.colorBox, { backgroundColor: '#FFD700' }]} onPress={() => pickColor('#FFD700')} />
          </View>

        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 10,
  },

  greeting: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    width: '80%',
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 5,
  },

  counter: {
    fontSize: 50,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  buttonRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#333',
    padding: 15,
    marginHorizontal: 10,
    borderRadius: 10,
  },

  disabledButton: {
    backgroundColor: '#999',
  },

  resetButton: {
    backgroundColor: '#d9534f',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
  },

  colorToggle: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#555',
    padding: 15,
    borderRadius: 50,
  },

  colorPanel: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 15,
  },

  optionButton: {
    backgroundColor: '#444',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  colorChoices: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  colorBox: {
    width: 30,
    height: 30,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});