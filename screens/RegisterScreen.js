// screens/RegisterScreen.js

import { Button } from 'react-native';

const RegisterScreen = () => {
  const handleRegister = () => {
    // handle logic
  };

  return (
    <View>
      {/* Other inputs like email, password */}
      <Button title="Create Account" onPress={handleRegister} />
    </View>
  );
};
