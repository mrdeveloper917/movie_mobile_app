import {icons} from "@/constants/icons";
import {Image, Platform, ScrollView, StatusBar, Text, TouchableOpacity, View,} from "react-native";

import {SafeAreaView} from "react-native-safe-area-context";

// @ts-ignore
import profileImage from "@/assets/images/profile.jpg";


// Menu Item Component
const MenuItem = ({icon, title}: any) => (
    <TouchableOpacity
        activeOpacity={0.7}
        className="bg-dark-100 p-4 rounded-2xl flex-row items-center justify-between"
        style={{
            elevation: 4,
        }}
    >
        <View className="flex-row items-center">
            <Image
                source={icon}
                style={{width: 20, height: 20, marginRight: 12}}
                tintColor="#fff"
            />

            <Text className="text-white text-base font-semibold">
                {title}
            </Text>
        </View>

        <Image
            source={icons.arrow}
            style={{width: 16, height: 16, transform: [{rotate: "180deg"}]}}
            tintColor="#9CA4AB"
        />
    </TouchableOpacity>
);


const Profile = () => {
    return (
        <SafeAreaView className="flex-1 bg-primary">

            <StatusBar
                barStyle="light-content"
                backgroundColor="#030014"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 120, // important for tab bar space
                }}
            >

                {/* Header */}
                <View className="px-5 pt-4">
                    <Text className="text-white text-2xl font-bold">
                        Profile
                    </Text>
                </View>


                {/* Profile Card */}
                <View
                    className="mx-5 mt-6 bg-dark-100 rounded-3xl p-6 items-center"
                    style={{elevation: 6}}
                >

                    {/* Profile Image */}
                    <View className="relative">

                        <View className="p-1 rounded-full bg-accent">

                            <Image
                                source={profileImage}
                                style={{
                                    width: 110,
                                    height: 110,
                                    borderRadius: 100,
                                }}
                            />

                        </View>

                        {/* Edit icon */}
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className="absolute bottom-0 right-0 bg-accent rounded-full items-center justify-center"
                            style={{
                                width: 36,
                                height: 36,
                                elevation: 5,
                            }}
                        >
                            <Image
                                source={icons.person}
                                style={{width: 18, height: 18}}
                                tintColor="#fff"
                            />
                        </TouchableOpacity>

                    </View>


                    {/* Name */}
                    <Text className="text-white text-xl font-bold mt-4">
                        Ayush Thakur
                    </Text>


                    {/* Email */}
                    <Text className="text-gray-400 text-sm mt-1">
                        ayush@email.com
                    </Text>


                    {/* Edit Button */}
                    <TouchableOpacity
                        activeOpacity={0.8}
                        className="mt-5 bg-accent px-8 py-3 rounded-full"
                        style={{elevation: 4}}
                    >
                        <Text className="text-white font-semibold">
                            Edit Profile
                        </Text>
                    </TouchableOpacity>

                </View>


                {/* Menu Section */}
                <View className="mt-8 px-5 gap-4">

                    <MenuItem
                        icon={icons.person}
                        title="Personal Information"
                    />

                    <MenuItem
                        icon={icons.star}
                        title="Favorites"
                    />

                    <MenuItem
                        icon={icons.arrow}
                        title="Downloads"
                    />

                    <MenuItem
                        icon={icons.arrow}
                        title="Settings"
                    />

                </View>


                {/* Version */}
                <Text className="text-gray-500 text-center mt-10">
                    App Version 1.0.0
                </Text>

            </ScrollView>


            {/* Logout Button */}
            <View
                style={{
                    position: "absolute",
                    bottom: Platform.OS === "android" ? 20 : 30,
                    left: 20,
                    right: 20,
                }}
            >
                <TouchableOpacity
                    activeOpacity={0.8}
                    className="bg-red-500 py-4 rounded-2xl items-center"
                    style={{
                        elevation: 6,
                    }}
                >
                    <Text className="text-white font-semibold text-base">
                        Logout
                    </Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
};

export default Profile;
