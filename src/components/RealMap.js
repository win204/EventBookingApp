import { Platform } from 'react-native';

let RealMapComponent;
if (Platform.OS === 'web') {
  RealMapComponent = require('./RealMap.web').default;
} else {
  RealMapComponent = require('./RealMap.native').default;
}

export const RealMap = RealMapComponent;
export default RealMap;
