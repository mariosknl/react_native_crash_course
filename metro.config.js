const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// react-native-appwrite 0.29 still imports the pre-SDK-54 filesystem API.
// Expo SDK 58 keeps that API on expo-file-system/legacy, so only this package
// is redirected. That lets the app depend on a single expo-file-system.
const appwriteSegment = `${path.sep}react-native-appwrite${path.sep}`;
config.resolver.resolveRequest = (context, moduleName, platform) => {
	if (
		moduleName === "expo-file-system" &&
		context.originModulePath.includes(appwriteSegment)
	) {
		return context.resolveRequest(
			context,
			"expo-file-system/legacy",
			platform
		);
	}

	return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: "./global.css" });
