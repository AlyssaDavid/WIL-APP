import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/Loginscreen';
import SignupScreen from './screens/SignupScreen';
import Dashboard from './screens/DashBoard';
import ContactUs from './screens/ContactUs';
import ProfileScreen from './screens/ProfileScreen';
import ServicesScreen from './screens/ServicesScreen';
import CoursesSummarySixMonth from './screens/CoursesSummarySixMonth';
import CoursesSummarySixWeek from './screens/CoursesSummarySixweek';
import CourseDetail from './screens/CourseDetail';
import FeeCalculator from './screens/FeeCalculator';

export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  MainTabs: undefined;
  Services: undefined;
  DashBoard:undefined;
  Contact:undefined;
  CoursesSixMonth: undefined;
  CoursesSixWeek: undefined;
  CourseDetail: {
    title: string;
    fee: number;
    purpose: string;
    content: string[];
    duration: 'six-month' | 'six-week';
  };
  FeeCalculator: undefined;
  Profile: { name: string; email: string };


};


export type TabParamList = {
  Dashboard: undefined;
  Contact: undefined;
  Profile: undefined;
  Services: undefined;

};



const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();




function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#777',
        tabBarIcon: ({ color, size }) => {
          let iconName: string = 'home';
          if (route.name === 'Dashboard') iconName = 'home';
          else if (route.name === 'Contact') iconName = 'call';
          else if (route.name === 'Profile') iconName = 'person';
          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Contact" component={ContactUs} />
      <Tab.Screen name="Profile" component={ProfileScreen} initialParams={{ name: '', email: '' }} />
    </Tab.Navigator>
  );
}

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Services" component={ServicesScreen} />
        <Stack.Screen name="CoursesSixMonth" component={CoursesSummarySixMonth} />
        <Stack.Screen name="CoursesSixWeek" component={CoursesSummarySixWeek} />
        <Stack.Screen name="CourseDetail" component={CourseDetail} />
        <Stack.Screen name="FeeCalculator" component={FeeCalculator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
