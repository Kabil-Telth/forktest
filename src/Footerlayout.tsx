import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Footer = ({ navigation }: any) => {
  return (
    <View style={styles.footerContainer}>
      <TouchableOpacity style={styles.link}>
        <Text style={styles.linkText} onPress={()=>navigation.navigate('Home')}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.link}>
        <Text style={styles.linkText} onPress={()=>navigation.navigate()}>Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.link}>
        <Text style={styles.linkText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  link: {
    padding: 10,
  },
  linkText: {
    color: '#4A90E2',
    fontWeight: '600',
    fontSize: 16,
  },
});