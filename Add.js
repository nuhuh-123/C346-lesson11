import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data';

export default function Add({ navigation }) {

    // State for the letter
    const [letter, setLetter] = useState('');

    // State for letter type (Vowels by default)
    const [letterType, setLetterType] = useState('Vowels');

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Letter:</Text>

            <TextInput
                style={styles.input}
                maxLength={1}
                value={letter}
                onChangeText={setLetter}
            />

            {/* Picker Select */}
            <Picker
                selectedValue={letterType}
                onValueChange={(value) => setLetterType(value)}
                style={styles.picker}
            >
                <Picker.Item label="Vowels" value="Vowels" />
                <Picker.Item label="Consonants" value="Consonants" />
            </Picker>

            <Button
                title="Submit"
                onPress={() => {
                    // Create temp JSON object
                    let temp = { key: letter.toLowerCase() };

                    // Add to correct section
                    if (letterType === 'Vowels') {
                        datasource[0].data.push(temp);
                    } else {
                        datasource[1].data.push(temp);
                    }

                    // Navigate back to Home
                    navigation.goBack();
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    label: {
        fontSize: 18,
        marginBottom: 8
    },
    input: {
        borderWidth: 1,
        borderColor: 'black',
        padding: 10,
        marginBottom: 20,
        fontSize: 18
    },
    picker: {
        borderWidth: 1,
        borderColor: 'black',
        marginBottom: 20
    }
});
