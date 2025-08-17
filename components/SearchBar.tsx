import {Image, Text, TextInput, View} from "react-native";
import {icons} from "@/constants/icons";
type Props = {
    placeHolder: string;
    onPress?: () => void;
    value?: string;
    onChangeText?: (text: string) => void;
}
const SearchBar = ({placeHolder, onPress, value, onChangeText}: Props) => {
    return (
        <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
            <Image source={icons.search} className="size-5" resizeMode={"contain"} tintColor="#ab8bff"/>
            <TextInput
                onPress={onPress}
                placeholder={placeHolder}
                value={value}
                onChangeText={onChangeText}
                placeholderTextColor="#A8B5DB"
                className="ml-2 flex-1 text-white"/>

        </View>
    )
}

export default SearchBar
