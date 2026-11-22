import { View, Text, SafeAreaView } from 'react-native';
import React from 'react'
import {Link} from "expo-router"



const SignIn = () => {
  return (
      <SafeAreaView className="flex-1 p-5 bg-background">
        <Text>SignIn</Text>
         <Link href="/(auth)/sign-up">Create Account</Link>
         <Link href="/(tabs)" replace>
  Go to Home
</Link>
      </SafeAreaView>
  )
}


export default SignIn