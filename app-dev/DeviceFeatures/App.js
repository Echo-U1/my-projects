//ACCELEROMETER
// import { useState, useEffect } from "react";
// import { View, Text, StyleSheet } from "react-native";
// import { Accelerometer } from "expo-sensors";

// export default function AccelerometerScreen() {
//   const [data, setData] = useState({ x: 0, y: 0, z: 0 });

//   useEffect(() => {
//     Accelerometer.setUpdateInterval(100);

//     const subscription = Accelerometer.addListener((sensorData) => {
//       setData(sensorData);
//     });

//     return () => subscription.remove();
//   }, []);

//   const backgroundColor = data.z >= 0.9 ? "#0099ff" : (data.y >= 0 ? "#00ff99" : "#ff0000" );

//   return (
//     <View style={[styles.container, { backgroundColor }]}>
//       <Text style={styles.title}>Accelerometer</Text>
//       <Text style={styles.data}>X: {data.x.toFixed(3)}</Text>
//       <Text style={styles.data}>Y: {data.y.toFixed(3)}</Text>
//       <Text style={styles.data}>Z: {data.z.toFixed(3)}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center" },
//   title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
//   data: { fontSize: 18, marginBottom: 10 },
// });




// FLASHLIGHT
// import { useState, useRef } from "react";
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import { CameraView } from "expo-camera";

// export default function FlashlightScreen() {
//   const [isOn, setIsOn] = useState(false);
//   const [isStrobe, setIsStrobe] = useState(false);
//   const intervalRef = useRef(null);

//   const toggleStrobe = () => {
//     if (isStrobe) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//       setIsStrobe(false);
//       setIsOn(false);
//     } else {
//       setIsOn(false);
//       setIsStrobe(true);
//       let state = false;
//       intervalRef.current = setInterval(() => {
//         state = !state;
//         setIsOn(state);
//       }, 200);
//     }
//   };

//   const toggleFlashlight = () => {
//     if (isStrobe) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//       setIsStrobe(false);
//     }
//     setIsOn((prev) => !prev);
//   };

//   return (
//     <View style={styles.container}>

//       <CameraView
//         style={styles.hiddenCamera}
//         enableTorch={isOn}
//         facing="back"
//       />

//       <Text style={styles.status}>{isStrobe ? "STROBE" : isOn ? "ON" : "OFF"}</Text>

//       <TouchableOpacity
//         style={[styles.button, isOn && !isStrobe && styles.buttonOn]}
//         onPress={toggleFlashlight}
//       >
//         <Text style={styles.buttonText}>
//           {isOn && !isStrobe ? "Turn Off" : "Turn On"}
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         style={[styles.button, isStrobe && styles.buttonStrobe]}
//         onPress={toggleStrobe}
//       >
//         <Text style={styles.buttonText}>
//           {isStrobe ? "Stop Strobe" : "Strobe"}
//         </Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 16, backgroundColor: "#fff" },
//   hiddenCamera: { width: 1, height: 1, position: "absolute" },
//   status: { fontSize: 32, fontWeight: "bold" },
//   button: { backgroundColor: "#2c2c2c", padding: 16, borderRadius: 12, width: 200, alignItems: "center" },
//   buttonOn: { backgroundColor: "#ffae00" },
//   buttonStrobe: { backgroundColor: "#ff4444" },
//   buttonText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
// });





//VIBRATIONS
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import * as Haptics from "expo-haptics";

// export default function VibrationScreen() {

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Vibration</Text>
//       <Text style={styles.subtitle}>Tap a button to feel the difference</Text>

//       <TouchableOpacity style={styles.lightBtn}
//         onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
//         <Text style={styles.btnText}>Light</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.mediumBtn}
//         onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
//         <Text style={styles.btnText}>Medium</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.heavyBtn}
//         onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)}>
//         <Text style={styles.btnText}>Heavy</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 16 },
//   title: { fontSize: 28, fontWeight: "bold", marginBottom: 8 },
//   subtitle: { fontSize: 14, color: "#888", marginBottom: 20 },
//   lightBtn: { backgroundColor: "#E0E0E0", padding: 16, borderRadius: 12, width: 200, alignItems: "center" },
//   mediumBtn: { backgroundColor: "#FFEA00", padding: 16, borderRadius: 12, width: 200, alignItems: "center" },
//   heavyBtn: { backgroundColor: "#FF1744", padding: 16, borderRadius: 12, width: 200, alignItems: "center" },
//   btnText: { fontSize: 16, fontWeight: "bold" },
// });