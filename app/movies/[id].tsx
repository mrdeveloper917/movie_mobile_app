import {ActivityIndicator, Image, Platform, ScrollView, StatusBar, Text, TouchableOpacity, View,} from "react-native";

import {useLocalSearchParams, useRouter} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";

import {icons} from "@/constants/icons";
import useFetch from "@/services/useFetch";
import {fetchMovieDetails} from "@/services/api";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {useEffect, useState} from "react";


interface MovieInfoProps {
    label: string;
    value?: string | number | null;
}

const MovieInfo = ({label, value}: MovieInfoProps) => (
    <View className="mt-5">
        <Text className="text-gray-400 text-xs uppercase tracking-wider">
            {label}
        </Text>

        <Text className="text-white font-semibold text-sm mt-1 leading-5">
            {value || "N/A"}
        </Text>
    </View>
);


const Details = () => {

    const router = useRouter();
    const {id} = useLocalSearchParams();

    const {data: movie, loading} = useFetch(() =>
        fetchMovieDetails(id as string)
    );

    const [isSaved, setIsSaved] = useState(false);


    // Check if movie already saved
    useEffect(() => {
        checkIfSaved();
    }, [movie]);


    const checkIfSaved = async () => {
        try {
            const existing = await AsyncStorage.getItem("savedMovies");

            if (existing && movie) {

                const movies = JSON.parse(existing);

                const found = movies.find(
                    (item: any) => item.id === movie.id
                );

                setIsSaved(!!found);
            }

        } catch (error) {
            console.log(error);
        }
    };


    // Save movie function
    const saveMovie = async () => {

        try {

            const existing = await AsyncStorage.getItem("savedMovies");

            let movies = existing ? JSON.parse(existing) : [];

            if (isSaved) {

                // Remove movie
                movies = movies.filter(
                    (item: any) => item.id !== movies.id
                );

                await AsyncStorage.setItem(
                    "savedMovies",
                    JSON.stringify(movies)
                );

                setIsSaved(false);

            } else {

                // Save movie
                movies.push(movie);

                await AsyncStorage.setItem(
                    "savedMovies",
                    JSON.stringify(movies)
                );

                setIsSaved(true);
            }

        } catch (error) {
            console.log(error);
        }

    };


    // Loading Screen
    if (loading) {
        return (
            <SafeAreaView className="flex-1 bg-primary justify-center items-center">

                <StatusBar barStyle="light-content" backgroundColor="#030014"/>

                <ActivityIndicator size="large" color="#E50914"/>

                <Text className="text-gray-400 mt-3">
                    Loading movie details...
                </Text>

            </SafeAreaView>
        );
    }


    return (
        <SafeAreaView className="flex-1 bg-primary">

            <StatusBar barStyle="light-content" backgroundColor="#030014"/>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{paddingBottom: 140}}
            >

                {/* Poster */}
                <View className="relative">

                    <Image
                        source={{
                            uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
                        }}
                        className="w-full h-[550px]"
                        resizeMode="cover"
                    />


                    {/* Back Button */}
                    <TouchableOpacity
                        onPress={router.back}
                        className="absolute top-12 left-5 bg-black/60 p-3 rounded-full"
                    >
                        <Image
                            source={icons.arrow}
                            className="w-5 h-5 rotate-180"
                            tintColor="#fff"
                        />
                    </TouchableOpacity>


                    {/* Save Button */}
                    <TouchableOpacity
                        onPress={saveMovie}
                        className="absolute top-12 right-5 bg-black/60 p-3 rounded-full"
                    >
                        <Image
                            source={icons.save}
                            className="w-5 h-5"
                            tintColor={isSaved ? "#E50914" : "#ffffff"}
                        />
                    </TouchableOpacity>


                    {/* Play Button */}
                    <TouchableOpacity
                        className="absolute bottom-6 right-6 bg-accent rounded-full justify-center items-center"
                        style={{
                            width: 60,
                            height: 60,
                        }}
                    >
                        <Image
                            source={icons.play}
                            className="w-6 h-6 ml-1"
                            tintColor="#fff"
                        />
                    </TouchableOpacity>

                </View>


                {/* Content */}
                <View className="px-5 pt-5">

                    <Text className="text-white font-bold text-3xl">
                        {movie?.title}
                    </Text>

                    <Text className="text-gray-400 text-sm mt-2">
                        {movie?.release_date?.split("-")[0]} • {movie?.runtime} min
                    </Text>


                    {/* Rating */}
                    <View className="flex-row items-center bg-dark-100 self-start px-4 py-2 rounded-xl mt-4">

                        <Image
                            source={icons.star}
                            className="w-4 h-4"
                        />

                        <Text className="text-white font-bold text-sm ml-2">
                            {movie?.vote_average?.toFixed(1)} / 10
                        </Text>

                        <Text className="text-gray-400 text-sm ml-2">
                            ({movie?.vote_count} votes)
                        </Text>

                    </View>


                    <MovieInfo label="Overview" value={movie?.overview}/>

                    <MovieInfo
                        label="Genres"
                        value={movie?.genres?.map(g => g.name).join(" • ")}
                    />


                    <View className="flex-row justify-between">

                        <View className="w-[48%]">
                            <MovieInfo
                                label="Budget"
                                value={`$${Math.round((movie?.budget ?? 0) / 1_000_000)}M`}
                            />
                        </View>

                        <View className="w-[48%]">
                            <MovieInfo
                                label="Revenue"
                                value={`$${Math.round((movie?.revenue ?? 0) / 1_000_000)}M`}
                            />
                        </View>

                    </View>


                    <MovieInfo
                        label="Production Companies"
                        value={movie?.production_companies?.map(c => c.name).join(" • ")}
                    />

                </View>

            </ScrollView>


            {/* Bottom Back Button */}
            <View
                style={{
                    position: "absolute",
                    bottom: Platform.OS === "android" ? 20 : 30,
                    left: 20,
                    right: 20,
                }}
            >

                <TouchableOpacity
                    onPress={router.back}
                    className="bg-accent py-4 rounded-2xl flex-row justify-center items-center"
                >

                    <Image
                        source={icons.arrow}
                        className="w-4 h-4 rotate-180"
                        tintColor="#fff"
                    />

                    <Text className="text-white font-semibold ml-2">
                        Back to Home
                    </Text>

                </TouchableOpacity>

            </View>

        </SafeAreaView>
    );
};

export default Details;
