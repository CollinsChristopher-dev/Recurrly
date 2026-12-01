const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

const config = withNativewind(getDefaultConfig(__dirname));

const nativewindResolver = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const origin = context.originModulePath.replace(/\\/g, "/");

  if (
    moduleName === "react-native" &&
    origin.includes("/node_modules/expo-asset/")
  ) {
    return context.resolveRequest(context, moduleName, platform);
  }

  return nativewindResolver(context, moduleName, platform);
};

module.exports = config;