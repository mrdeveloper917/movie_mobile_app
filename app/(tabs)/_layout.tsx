import {Tabs} from "expo-router";
import {Image, ImageBackground, Platform, Text, View,} from "react-native";

import {icons} from "@/constants/icons";
import {images} from "@/constants/images";


// Tab Icon Component
function TabIcon({focused, icon, title}: any) {

    if (focused) {
        return (
            <View
                style={{
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >

                <ImageBackground
                    source={images.highlight}
                    resizeMode="stretch"
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",

                        paddingHorizontal: 16,
                        height: 42,
                        borderRadius: 50,

                        minWidth: 110,
                    }}
                >

                    <Image
                        source={icon}
                        style={{
                            width: 20,
                            height: 20,
                            tintColor: "#151312",
                        }}
                    />

                    <Text
                        style={{
                            color: "#151312",
                            fontSize: 14,
                            fontWeight: "600",
                            marginLeft: 6,
                        }}
                    >
                        {title}
                    </Text>

                </ImageBackground>

            </View>
        );
    }


    return (
        <View
            style={{
                justifyContent: "center",
                alignItems: "center",
                height: 50,
                width: 60,
            }}
        >

            <Image
                source={icon}
                style={{
                    width: 22,
                    height: 22,
                    tintColor: "#A8B5DB",
                }}
            />

        </View>
    );
}


export default function TabsLayout() {

    return (

        <Tabs

            screenOptions={{

                headerShown: false,

                tabBarShowLabel: false,

                tabBarHideOnKeyboard: true,

                tabBarItemStyle: {
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                },

                tabBarStyle: {

                    position: "absolute",

                    bottom: Platform.OS === "android" ? 20 : 30,

                    left: 16,
                    right: 16,

                    height: 65,

                    backgroundColor: "#0F0D23",

                    borderRadius: 50,

                    borderWidth: 1,
                    borderColor: "#1F1B3A",

                    paddingHorizontal: 10,

                    // Android shadow
                    elevation: 12,

                    // iOS shadow
                    shadowColor: "#000",
                    shadowOffset: {
                        width: 0,
                        height: 10,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 10,

                },

            }}

        >


            {/* Home */}
            <Tabs.Screen
                name="index"
                options={{

                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.home}
                            title="Home"
                        />
                    ),

                }}
            />


            {/* Search */}
            <Tabs.Screen
                name="search"
                options={{

                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.search}
                            title="Search"
                        />
                    ),

                }}
            />


            {/* Save */}
            <Tabs.Screen
                name="save"
                options={{

                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.save}
                            title="My List"
                        />
                    ),

                }}
            />


            {/* Profile */}
            <Tabs.Screen
                name="profile"
                options={{

                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            icon={icons.person}
                            title="Profile"
                        />
                    ),

                }}
            />


        </Tabs>

    );

}
