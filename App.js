import { useState } from "react";
import { StyleSheet, View, FlatList, Button } from "react-native";
import { StatusBar } from "expo-status-bar";

import GoalItem from "./components/GoalItem";
import GoalInput from "./components/GoalInput";

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endGoalHandler() {
    setModalIsVisible(false);
  }
  function addGoalHandler(enteredGoalText) {
    //console.log(enteredGoalText)
    setCourseGoals((currentCourseGoals) => [...courseGoals, enteredGoalText]);
    endGoalHandler();
  }

  function deleteGoalHandler(id) {
    // console.log("Goal Deleted");
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal, index) => index !== id);
    });
  }
  return (
    <>
      <StatusBar style="light" />
      <View style={styles.appContainer}>
        <Button
          title="Add New Goal"
          color="#5e0acc"
          onPress={startAddGoalHandler}
      />
      {/* This is view below is meant for the user Input field */}
      <GoalInput 
        visible={modalIsVisible} 
        onAddGoal={addGoalHandler}
        onCancel={endGoalHandler}
      />
      {/* This view below is meant to display the list of goals */}
      <FlatList
        data={courseGoals}
        renderItem={({ item, index }) => (
          <GoalItem text={item} id={index} onDeleteGoal={deleteGoalHandler} />
        )}
        keyExtractor={(item, index) => index.toString()}
        style={styles.goalsContainer}
      />
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop:50,
    paddingHorizontal: 16,
    //backgroundColor: '#1e085a'
  },

  goalsContainer: {
    flex: 5,
  },
});
