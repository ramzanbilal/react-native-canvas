import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DrawingCanvas from './screens/DrawingCanvas';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <DrawingCanvas />
    </GestureHandlerRootView>
  );
}
