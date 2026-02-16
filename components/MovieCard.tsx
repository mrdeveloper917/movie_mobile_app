import React from "react";
import {Image, StyleSheet, Text, TouchableOpacity, View,} from "react-native";

import {Link} from "expo-router";
import {icons} from "@/constants/icons";

const MovieCard = ({
                       id,
                       poster_path,
                       title,
                       vote_average,
                       release_date,
                   }: Movie) => {
    return (
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity style={styles.container} activeOpacity={0.85}>

                {/* Poster */}
                <Image
                    source={{
                        uri: poster_path
                            ? `https://image.tmdb.org/t/p/w500${poster_path}`
                            : "https://placehold.co/600x400/1a1a1a/ffffff.png",
                    }}
                    style={styles.poster}
                    resizeMode="cover"
                />

                {/* Title */}
                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>

                {/* Rating */}
                <View style={styles.ratingContainer}>
                    <Image
                        source={icons.star}
                        style={styles.starIcon}
                        resizeMode="contain"
                    />

                    <Text style={styles.ratingText}>
                        {Math.round(vote_average / 2)}
                    </Text>
                </View>

                {/* Release date and type */}
                <View style={styles.bottomContainer}>
                    <Text style={styles.dateText}>
                        {release_date?.split("-")[0]}
                    </Text>

                    <Text style={styles.typeText}>
                        Movie
                    </Text>
                </View>

            </TouchableOpacity>
        </Link>
    );
};

export default MovieCard;

const styles = StyleSheet.create({
    container: {
        width: "30%",
        marginBottom: 18,
    },

    poster: {
        width: "100%",
        height: 180,

        borderRadius: 14,

        backgroundColor: "#1a1a1a",

        // Android shadow
        elevation: 5,

        // iOS shadow
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowOffset: {width: 0, height: 4},
        shadowRadius: 6,
    },

    title: {
        marginTop: 8,

        fontSize: 14,
        fontWeight: "700",

        color: "#FFFFFF",

        minHeight: 36,
    },

    ratingContainer: {
        flexDirection: "row",
        alignItems: "center",

        marginTop: 4,
    },

    starIcon: {
        width: 14,
        height: 14,

        marginRight: 4,
    },

    ratingText: {
        fontSize: 13,
        fontWeight: "600",

        color: "#FFD700",
    },

    bottomContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",

        marginTop: 4,
    },

    dateText: {
        fontSize: 12,
        fontWeight: "500",

        color: "#A8B5DB",
    },

    typeText: {
        fontSize: 12,
        fontWeight: "500",

        color: "#A8B5DB",

        textTransform: "uppercase",
    },
});
