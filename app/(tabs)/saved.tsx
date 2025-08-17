import {Image, Text, View} from "react-native";
import {icons} from "@/constants/icons";

const Saved = () => {
    return (
        <View className="flex-1 px-10 bg-primary">
            <View className="flex-1 justify-center items-center flex flex-col gap-5">
                <Image source={icons.save} className="size-10" tintColor="#fff"/>
                <Text className="text-gray-500 text-base">Profile</Text>
            </View>
        </View>
    )
}

export default Saved
