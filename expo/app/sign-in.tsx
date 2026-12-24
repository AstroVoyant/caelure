import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  type TextInputInstance,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { supabase } from "@/integrations/supabase/client";
import { readable } from "@/lib/layout";
import { appLinks, openAppLink } from "@/lib/open-link";
import { signIn } from "@/lib/supabase-auth";
import { useThemeColors } from "@/lib/theme";

function signInMessage(error: unknown): string {
  const text = error instanceof Error ? error.message.toLowerCase() : "";
  if (text.includes("invalid login")) return "That email and password do not match a member account.";
  if (text.includes("not confirmed")) return "Confirm your email from the message we sent, then sign in.";
  return "Sign-in did not go through. Check your connection and try again.";
}

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const toast = useToast();
  const passwordRef = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async () => {
    const address = email.trim();
    if (!address || !password) {
      setMessage("Enter your email and password.");
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      await signIn(address, password);
    } catch (error) {
      setMessage(signInMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const resetPassword = async () => {
    const address = email.trim();
    if (!address) {
      setMessage("Enter your email first, then choose Forgot password.");
      return;
    }
    setMessage(null);
    try {
      const links = await appLinks();
      const { error } = await supabase.auth.resetPasswordForEmail(address, { redirectTo: links.resetPasswordUrl });
      if (error) throw error;
      toast.show({ message: "Password reset email sent" });
    } catch {
      setMessage("The reset email could not be sent. Try again in a moment.");
    }
  };

  const apply = async () => {
    if (!(await openAppLink("applyUrl"))) toast.show({ message: "The application could not be opened" });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        className="flex-1 bg-background"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          readable,
          { flexGrow: 1, justifyContent: "center", paddingTop: insets.top + 32, paddingBottom: insets.bottom + 32 },
        ]}
      >
        <View className="px-margin">
          <Text
            accessibilityRole="header"
            className="text-[34px] font-semibold text-foreground"
            style={{ lineHeight: 41, letterSpacing: -0.4 }}
          >
            Caelure
          </Text>
          <Text className="mt-stack text-[17px] text-muted-foreground" style={{ lineHeight: 22 }}>
            Sign in with your member account.
          </Text>

          <View className="mt-group gap-item">
            <Input
              accessibilityLabel="Email"
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              keyboardType="email-address"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              className="min-h-[52px] text-[17px]"
            />
            <Input
              ref={passwordRef}
              accessibilityLabel="Password"
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={submit}
              className="min-h-[52px] text-[17px]"
            />
            {message ? (
              <Text accessibilityLiveRegion="polite" className="text-[15px] text-destructive">
                {message}
              </Text>
            ) : null}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign in"
            accessibilityState={{ disabled: busy, busy }}
            disabled={busy}
            onPress={submit}
            className="mt-group min-h-[52px] items-center justify-center rounded-control bg-primary active:opacity-90"
          >
            {busy ? (
              <ActivityIndicator color={colors.primaryForeground} />
            ) : (
              <Text className="text-[17px] font-semibold text-primary-foreground">Sign in</Text>
            )}
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={resetPassword}
            className="mt-stack min-h-[44px] items-center justify-center active:opacity-60"
          >
            <Text className="text-[15px] text-primary">Forgot password?</Text>
          </Pressable>

          <View className="mt-group items-center">
            <Text className="text-center text-[15px] text-muted-foreground">Caelure is by application.</Text>
            <Pressable
              accessibilityRole="link"
              onPress={apply}
              className="min-h-[44px] items-center justify-center px-inset active:opacity-60"
            >
              <Text className="text-[15px] font-semibold text-primary">Apply for membership</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
