// import { Text, View } from "react-native";

// export default function Index() {
//   return (
//     <View className="flex-1 items-center justify-center bg-white">
//       <Text className="text-xl font-bold text-blue-500">
//         Welcome to Nativewind!
//       </Text>
//     </View>
//   );
// }

import { Redirect } from "expo-router";
import React from "react";

const index = () => {
  return <Redirect href="/(root)/(tabs)" />;
};

export default index;

