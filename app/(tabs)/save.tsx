import {icons} from "@/constants/icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {FlatList, Image, Platform, StatusBar, Text, TouchableOpacity, View,} from "react-native";

import {SafeAreaView} from "react-native-safe-area-context";
import {useCallback, useState} from "react";
import {useFocusEffect} from "expo-router";

const Save = () => {
    const [savedMovies, setSavedMovies] = useState<any[]>([]);

    // Load movies
    const loadSavedMovies = async () => {
        try {
            const data = await AsyncStorage.getItem("savedMovies");

            if (data) {
                setSavedMovies(JSON.parse(data));
            } else {
                setSavedMovies([]);
            }
        } catch (error) {
            console.log(error);
        }
    };

    // Auto reload when screen opens
    useFocusEffect(
        useCallback(() => {
            loadSavedMovies();
        }, [])
    );

    // Remove movie
    const removeMovie = async (id: number) => {
        try {
            const filtered = savedMovies.filter(
                (movie) => movie.id !== id
            );

            setSavedMovies(filtered);

            await AsyncStorage.setItem(
                "savedMovies",
                JSON.stringify(filtered)
            );
        } catch (error) {
            console.log(error);
        }
    };

    // Movie Card
    const renderItem = ({item}: any) => (
        <View className="w-1/2 px-2 mb-4">

            <View className="bg-dark-100 rounded-xl overflow-hidden">

                {/* Poster */}
                <Image
                    source={{
                        uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
                    }}
                    className="w-full h-56"
                    resizeMode="cover"
                />

                {/* Remove button */}
                <TouchableOpacity
                    onPress={() => removeMovie(item.id)}
                    className="absolute top-2 right-2 bg-black/70 p-2 rounded-full"
                >
                    <Image
                        source={icons.save}
                        className="w-4 h-4"
                        tintColor="#E50914"
                    />
                </TouchableOpacity>

            </View>

            {/* Title */}
            <Text
                className="text-white text-sm font-semibold mt-2"
                numberOfLines={2}
            >
                {item.title}
            </Text>

            {/* Year */}
            <Text className="text-gray-400 text-xs">
                {item.release_date?.split("-")[0]}
            </Text>

        </View>
    );

    const isEmpty = savedMovies.length === 0;

    return (
        <SafeAreaView className="flex-1 bg-primary">

            <StatusBar barStyle="light-content" backgroundColor="#030014"/>

            {/* Header */}
            <View className="px-5 pt-4 pb-3 flex-row justify-between items-center">

                <Text className="text-white text-2xl font-bold">
                    My List
                </Text>

                <View className="bg-dark-100 p-3 rounded-xl">
                    <Image
                        source={icons.save}
                        className="w-5 h-5"
                        tintColor="#fff"
                    />
                </View>

            </View>


            {/* Stats Card */}
            <View className="mx-5 mt-3 bg-dark-100 rounded-2xl p-5 flex-row justify-between">

                <View className="items-center flex-1">
                    <Text className="text-white text-xl font-bold">
                        {savedMovies.length}
                    </Text>
                    <Text className="text-gray-400 text-xs">
                        Saved Movies
                    </Text>
                </View>

                <View className="items-center flex-1">
                    <Text className="text-white text-xl font-bold">
                        0
                    </Text>
                    <Text className="text-gray-400 text-xs">
                        Watched
                    </Text>
                </View>

                <View className="items-center flex-1">
                    <Text className="text-white text-xl font-bold">
                        0
                    </Text>
                    <Text className="text-gray-400 text-xs">
                        Downloaded
                    </Text>
                </View>

            </View>


            {/* Empty State */}
            {isEmpty ? (

                <View className="flex-1 justify-center items-center px-6">

                    <View className="bg-dark-100 w-28 h-28 rounded-full justify-center items-center mb-5">

                        <Image
                            source={icons.save}
                            className="w-12 h-12"
                            tintColor="#fff"
                        />

                    </View>

                    <Text className="text-white text-xl font-bold">
                        No Saved Movies
                    </Text>

                    <Text className="text-gray-400 text-sm mt-2 text-center">
                        Tap the save icon on any movie to add it here.
                    </Text>

                </View>

            ) : (

                <FlatList
                    data={savedMovies}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    contentContainerStyle={{
                        paddingHorizontal: 10,
                        paddingTop: 15,
                        paddingBottom: 120,
                    }}
                    showsVerticalScrollIndicator={false}
                />

            )}

            {/* Bottom Info */}
            <View
                style={{
                    position: "absolute",
                    bottom: Platform.OS === "android" ? 15 : 25,
                    width: "100%",
                }}
                className="items-center"
            >
                <Text className="text-gray-500 text-xs">
                    Your saved movies appear here
                </Text>
            </View>

        </SafeAreaView>
    );
};

export default Save;
