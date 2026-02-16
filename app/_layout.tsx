import {Stack} from "expo-router";
import "./globals.css";

import {StatusBar, View} from "react-native";


export default function RootLayout() {

    return (

        <View style={{flex: 1, backgroundColor: "#030014"}}>

            {/* Status Bar */}
            <StatusBar
                hidden={false}
                barStyle="light-content"
                backgroundColor="#030014"
                translucent={false}
            />


            {/* Stack Navigator */}
            <Stack

                screenOptions={{

                    headerShown: false,

                    animation: "slide_from_right",

                    contentStyle: {
                        backgroundColor: "#030014",
                    },

                }}

            >

                {/* Tabs */}
                <Stack.Screen
                    name="(tabs)"
                />


                {/* Movie Details */}
                <Stack.Screen
                    name="movies/[id]"
                    options={{
                        animation: "fade",
                    }}
                />

            </Stack>

        </View>

    );

}
