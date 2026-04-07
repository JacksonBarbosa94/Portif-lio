import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0f0',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 150,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 80,
    paddingTop: 20,
    
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,


    
  },
  links: {
    fontSize: 16,
    color: 'blue',
    marginTop: 10,
    borderWidth: 3,
    borderColor: 'black',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,

  },
  navButton: {
    marginTop: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#111',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },


});