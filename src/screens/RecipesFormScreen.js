import { View,Text,TextInput,TouchableOpacity,Image,StyleSheet,ScrollView,} from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {widthPercentageToDP as wp,heightPercentageToDP as hp,} from "react-native-responsive-screen";

export default function RecipesFormScreen({ route, navigation }) {
  const { recipeToEdit, recipeIndex, onrecipeEdited } = route.params || {};
  const [title, setTitle] = useState(recipeToEdit ? recipeToEdit.title : "");
  const [image, setImage] = useState(recipeToEdit ? recipeToEdit.image : "");
  const [ingredients, setIngredients] = useState(
    recipeToEdit ? recipeToEdit.ingredients || "" : ""
  );
  const [description, setDescription] = useState(
    recipeToEdit ? recipeToEdit.description : ""
  );

  const saverecipe = async () => {
    if (!title.trim()) {
      alert("Please enter a recipe name.");
      return;
    }
    const newrecipe = {
      // keep the same id when editing so favorites keep working
      idFood: recipeToEdit && recipeToEdit.idFood ? recipeToEdit.idFood : "custom_" + Date.now(),
      title,
      image,
      ingredients,
      description,
    };
    try {
      const existing = await AsyncStorage.getItem("customrecipes");
      const recipes = existing ? JSON.parse(existing) : [];
      if (recipeToEdit !== undefined && recipeIndex !== undefined) {
        recipes[recipeIndex] = newrecipe;
      } else {
        recipes.push(newrecipe);
      }
      await AsyncStorage.setItem("customrecipes", JSON.stringify(recipes));
      if (recipeToEdit && onrecipeEdited) onrecipeEdited();
      navigation.goBack();
    } catch (error) {
      console.error("Error saving the recipe:", error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TextInput
        placeholder="Recipe name"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Text style={styles.imagePlaceholder}>Upload Image URL</Text>
      )}
      <TextInput
        placeholder="Ingredients (one per line)"
        value={ingredients}
        onChangeText={setIngredients}
        multiline={true}
        numberOfLines={4}
        style={[styles.input, { height: hp(15), textAlignVertical: "top" }]}
      />
      <TextInput
        placeholder="Step-by-step instructions"
        value={description}
        onChangeText={setDescription}
        multiline={true}
        numberOfLines={4}
        style={[styles.input, { height: hp(20), textAlignVertical: "top" }]}
      />
      <TouchableOpacity onPress={saverecipe} style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(4),
  },
  input: {
    marginTop: hp(4),
    borderWidth: 1,
    borderColor: "#ddd",
    padding: wp(.5),
    marginVertical: hp(1),
  },
  image: {
    width: 300,
    height:200,
    margin: wp(2),
  },
  imagePlaceholder: {
    height: hp(20),
    justifyContent: "center",
    alignItems: "center",
    marginVertical: hp(1),
    borderWidth: 1,
    borderColor: "#ddd",
    textAlign: "center",
    padding: wp(2),
  },
  saveButton: {
    backgroundColor: "#4F75FF",
    padding: wp(.5),
    alignItems: "center",
    borderRadius: 5,
    marginTop: hp(2),
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});