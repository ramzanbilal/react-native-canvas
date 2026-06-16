import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 12,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 8,
  },
  colorSwatch: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorSwatchSelected: {
    borderColor: '#000',
    transform: [{ scale: 1.15 }],
  },
  widthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  widthButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  widthButtonSelected: {
    backgroundColor: '#e0e0e0',
    borderWidth: 1.5,
    borderColor: '#999',
  },
  widthDot: {},
  clearButton: {
    marginLeft: 'auto',
    paddingHorizontal: 18,
    paddingVertical: 8,
    backgroundColor: '#ff4d4d',
    borderRadius: 8,
  },
  clearButtonPressed: {
    opacity: 0.75,
  },
  clearButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
