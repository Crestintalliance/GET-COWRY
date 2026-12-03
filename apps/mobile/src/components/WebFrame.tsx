import type { ReactNode } from "react";
import { Text, useWindowDimensions, View } from "react-native";
import { useLang } from "@/lib/i18n";
import { colors } from "@/lib/theme";
import { goTo, isWeb } from "@/lib/web";

const APP_WIDTH = 440;
const APP_MAX_HEIGHT = 920;

/**
 * In a computer's browser, shows the app as a phone-sized panel in the middle of the page,
 * with a short pitch beside it on wide screens. On phones and in the store app it adds nothing.
 */
export function WebFrame({ children }: { children: ReactNode }) {
  const { width, height } = useWindowDimensions();
  const { t } = useLang();
  if (!isWeb || width < 600) return <>{children}</>;

  const side = width >= 1000;
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#031a12",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 64,
        padding: 24,
      }}
    >
      {side && (
        <View style={{ maxWidth: 360, gap: 18 }}>
          <Text
            accessibilityRole="link"
            onPress={() => goTo("/")}
            style={{ color: colors.lime, fontSize: 30, fontWeight: "800", letterSpacing: -0.5 }}
          >
            JoinCowry
          </Text>
          <Text style={{ color: colors.white, fontSize: 26, fontWeight: "700", lineHeight: 34 }}>{t.web.tagline}</Text>
          <Text style={{ color: colors.mist, fontSize: 16, lineHeight: 24 }}>{t.web.desktop}</Text>
        </View>
      )}
      <View
        style={{
          width: APP_WIDTH,
          height: Math.min(height - 48, APP_MAX_HEIGHT),
          borderRadius: 28,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: colors.line,
          backgroundColor: colors.night,
          boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
        }}
      >
        {children}
      </View>
    </View>
  );
}
