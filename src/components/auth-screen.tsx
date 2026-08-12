import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { type Href, useRouter } from 'expo-router';

import { Colors, Radius } from '@/constants/theme';
import { supabase } from '@/lib/supabase';

type AuthMode = 'sign-in' | 'sign-up';

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const isSignUp = mode === 'sign-up';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setMessage('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setMessage('Use a password with at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    setMessage(null);
    const result = isSignUp
      ? await supabase.auth.signUp({ email: normalizedEmail, password })
      : await supabase.auth.signInWithPassword({ email: normalizedEmail, password });

    setIsSubmitting(false);
    if (result.error) {
      setMessage(friendlyMessage(result.error.message, isSignUp));
      return;
    }
    if (isSignUp && !result.data.session) {
      setMessage('Check your inbox to confirm your email, then sign in.');
    }
  };

  return <SafeAreaView style={styles.safeArea}><KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <View style={styles.content}>
      <View style={styles.brand}><View style={styles.mark}><Text style={styles.markText}>L</Text></View><Text style={styles.brandName}>Life Log</Text><Text style={styles.tagline}>A visual record of the person you’re becoming.</Text></View>
      <View style={styles.form}>
        <Text style={styles.title}>{isSignUp ? 'Create your account' : 'Welcome back'}</Text>
        <Text style={styles.subtitle}>{isSignUp ? 'Start holding on to the days that matter.' : 'Continue your quiet record of progress.'}</Text>
        <TextInput value={email} onChangeText={setEmail} editable={!isSubmitting} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="Email address" placeholderTextColor={Colors.light.textTertiary} style={styles.input} />
        <TextInput value={password} onChangeText={setPassword} editable={!isSubmitting} secureTextEntry autoCapitalize="none" autoCorrect={false} placeholder="Password (6+ characters)" placeholderTextColor={Colors.light.textTertiary} style={styles.input} />
        {message ? <Text style={styles.message}>{message}</Text> : null}
        <Pressable onPress={submit} disabled={isSubmitting} style={({ pressed }) => [styles.submit, (pressed || isSubmitting) && styles.submitPressed]}><Text style={styles.submitText}>{isSubmitting ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}</Text></Pressable>
        <Pressable disabled={isSubmitting} onPress={() => router.replace((isSignUp ? '/sign-in' : '/sign-up') as Href)} style={styles.switch}><Text style={styles.switchText}>{isSignUp ? 'Already have an account? Sign in' : 'New to Life Log? Create an account'}</Text></Pressable>
      </View>
    </View>
  </KeyboardAvoidingView></SafeAreaView>;
}

function friendlyMessage(rawMessage: string, isSignUp: boolean) {
  const message = rawMessage.toLowerCase();
  if (message.includes('invalid login credentials')) return 'Email or password is incorrect.';
  if (message.includes('already registered') || message.includes('already been registered')) return 'An account already exists for this email.';
  if (message.includes('password')) return 'Use a password that meets the required length.';
  if (message.includes('rate limit')) return 'Please wait a moment before trying again.';
  return isSignUp ? 'We couldn’t create your account. Please try again.' : 'We couldn’t sign you in. Please try again.';
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.light.background }, keyboard: { flex: 1 }, content: { flex: 1, width: '100%', maxWidth: 430, alignSelf: 'center', padding: 24, justifyContent: 'space-between', gap: 48 },
  brand: { marginTop: 48, gap: 8 }, mark: { width: 48, height: 48, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.light.primarySoft }, markText: { color: Colors.light.primary, fontSize: 20, fontWeight: '700' }, brandName: { color: Colors.light.text, fontSize: 24, fontWeight: '700', marginTop: 10 }, tagline: { color: Colors.light.textSecondary, fontSize: 14, lineHeight: 20, maxWidth: 270 },
  form: { gap: 12, marginBottom: 42 }, title: { color: Colors.light.text, fontSize: 24, fontWeight: '700' }, subtitle: { color: Colors.light.textSecondary, fontSize: 14, lineHeight: 20, marginBottom: 10 }, input: { height: 50, backgroundColor: Colors.light.surface, borderColor: Colors.light.border, borderWidth: 1, borderRadius: Radius.small, color: Colors.light.text, fontSize: 15, paddingHorizontal: 14 }, message: { color: '#A24C45', fontSize: 13, lineHeight: 18 }, submit: { height: 50, borderRadius: Radius.small, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.light.primary, marginTop: 4 }, submitPressed: { opacity: 0.65 }, submitText: { color: Colors.light.primaryText, fontSize: 15, fontWeight: '700' }, switch: { alignSelf: 'center', paddingVertical: 8 }, switchText: { color: Colors.light.primary, fontSize: 13, fontWeight: '700' },
});
