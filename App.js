import { useState } from "react";
import { StyleSheet, Text, View, Button, TextInput } from "react-native";

export default function App() {
  const [enteredGoalText, SetEntederedGoalText] = useState("");
  const [courseGoals, setCourseGoals] = useState([]);
  function goalInputHandler(enteredText) {
    SetEntederedGoalText(enteredText);
    // console.log(enteredText);
  }

  function addGoalHandler() {
    //console.log(enteredGoalText)
    setCourseGoals((currentCourseGoals) => [...courseGoals, enteredGoalText]);
  }
  return (
    <View style={styles.appContainer}>
      {/* This is view below is meant for the user Input field */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter Your Course Goal"
          style={styles.textInput}
          onChangeText={goalInputHandler}
        />
        <Button title="Add Goal" onPress={addGoalHandler} />
      </View>
      {courseGoals.map((goal) => (
        <Text style={styles.goalsInItemList} key={goal}>
          {goal}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 16,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    paddingBottom: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ccccccc",
    width: "70%",
    marginRight: 8,
    padding: 8,
  },
  goalsContainer: {
    flex: 5,
  },
  goalsInItemList: {
    margin: 3,
    padding: 10,
    borderRadius: 6,
    backgroundColor: "#5e0acc",
    color: "white",
  },
});
