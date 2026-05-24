import { Ionicons } from "@expo/vector-icons";
import { Alert, Image, Pressable, Text, View } from "react-native";

import { AppButton } from "../../../components/AppButton";
import { colors } from "../../../constants";
import type { User } from "../../../services/auth.service";
import type { ActiveRental, ProfileMenuItem, RentalHistoryItem } from "./data";
import { styles } from "./styles";

type ProfileHeaderProps = {
  user: User;
  onTopUp: () => void;
};

type ActiveRentalCardProps = {
  rental: ActiveRental;
  onOpenBox: (rental: ActiveRental) => void;
  onDetails: (rental: ActiveRental) => void;
};

type HistoryCardProps = {
  item: RentalHistoryItem;
};

type SettingsListProps = {
  items: ProfileMenuItem[];
  onPress: (item: ProfileMenuItem) => void;
};

const showStub = (title: string) => {
  Alert.alert(title, "Раздел скоро будет доступен.");
};

export function GuestProfile({
  onLogin,
  onRegister,
}: {
  onLogin: () => void;
  onRegister: () => void;
}) {
  return (
    <View style={styles.guestCard}>
      <View style={styles.guestIcon}>
        <Ionicons name="person-circle-outline" size={34} color={colors.brandDark} />
      </View>
      <Text style={styles.guestTitle}>Войдите в профиль</Text>
      <Text style={styles.guestText}>
        После входа здесь появятся активные аренды, баланс, история заказов и настройки аккаунта.
      </Text>
      <AppButton title="Войти" iconRight="log-in-outline" onPress={onLogin} />
      <AppButton title="Регистрация" variant="ghost" onPress={onRegister} />
    </View>
  );
}

const formatBalance = (balance: number) => `${balance.toLocaleString("ru-RU")} ₽`;

export function ProfileHeader({ user, onTopUp }: ProfileHeaderProps) {
  const displayName = user.fullName || "Пользователь ToolBox";

  return (
    <View style={styles.profileHeader}>
      <View style={styles.logoRow}>
        <Ionicons name="construct" size={16} color={colors.textPrimary} />
        <Text style={styles.logoText}>ToolBox</Text>
      </View>

      <View style={styles.avatarWrap}>
        {user.photoUrl ? (
          <Image source={{ uri: user.photoUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={38} color={colors.textMuted} />
          </View>
        )}
        {user.isVerified ? (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={12} color={colors.brandDark} />
          </View>
        ) : null}
      </View>

      <Text style={styles.profileName}>{displayName}</Text>
      <Text style={styles.profileRole}>Клиент ToolBox</Text>

      <View style={styles.badgeRow}>
        <View style={[styles.verifiedPill, !user.isVerified && styles.unverifiedPill]}>
          <Text style={[styles.verifiedPillText, !user.isVerified && styles.unverifiedPillText]}>
            {user.isVerified ? "VERIFIED" : "НЕ ВЕРИФИЦИРОВАН"}
          </Text>
        </View>
      </View>

      <Text style={styles.phoneText}>+{user.phone}</Text>
      <Text style={styles.balanceLabel}>Баланс счета</Text>
      <Text style={styles.balance}>{formatBalance(user.balance)}</Text>
      <Pressable style={styles.topUpButton} onPress={onTopUp}>
        <Text style={styles.topUpButtonText}>Пополнить</Text>
      </Pressable>
    </View>
  );
}

export function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {!!action && <Text style={styles.sectionAction}>{action}</Text>}
    </View>
  );
}

export function ActiveRentalCard({ rental, onOpenBox, onDetails }: ActiveRentalCardProps) {
  return (
    <View style={styles.rentalCard}>
      <Image source={{ uri: rental.imageUrl }} style={styles.rentalImage} />
      <View style={styles.rentalBody}>
        <View style={styles.rentalTitleRow}>
          <Text style={styles.rentalTitle}>{rental.title}</Text>
          <Text style={styles.serial}>{rental.serialNumber}</Text>
        </View>
        <View style={styles.rentalMetaRow}>
          <Text style={styles.daysLeft}>{rental.daysLeft}</Text>
        </View>
        <View style={styles.locationRow}>
          <View>
            <Text style={styles.locationLabel}>Расположение</Text>
            <Text style={styles.locationValue}>{rental.location}</Text>
          </View>
          <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
        </View>
        <View style={styles.codePanel}>
          <Text style={styles.codeLabel}>Код доступа</Text>
          <Text style={styles.codeValue}>{rental.accessCode}</Text>
        </View>
        <Pressable style={styles.openBoxButton} onPress={() => onOpenBox(rental)}>
          <Text style={styles.openBoxButtonText}>Открыть бокс</Text>
        </Pressable>
        <Pressable style={styles.detailsButton} onPress={() => onDetails(rental)}>
          <Text style={styles.detailsButtonText}>Детали заказа</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function HistoryCard({ item }: HistoryCardProps) {
  return (
    <View style={styles.historyRow}>
      <View style={styles.historyIcon}>
        <Ionicons name={item.icon} size={18} color={colors.textSecondary} />
      </View>
      <View style={styles.historyInfo}>
        <Text style={styles.historyTitle}>{item.title}</Text>
        <Text style={styles.historyDate}>{item.date}</Text>
        <Text style={styles.historyBox}>{item.box}</Text>
      </View>
      <View style={styles.historyAmountWrap}>
        <Text style={styles.historyAmount}>{item.amount}</Text>
        <Text style={styles.historyStatus}>{item.status}</Text>
      </View>
    </View>
  );
}

export function SettingsList({ items, onPress }: SettingsListProps) {
  return (
    <View style={styles.settingsList}>
      {items.map((item) => (
        <Pressable key={item.id} style={styles.settingsRow} onPress={() => onPress(item)}>
          <Ionicons
            name={item.icon}
            size={17}
            color={item.danger ? colors.danger : colors.textSecondary}
          />
          <Text style={[styles.settingsText, item.danger && styles.settingsTextDanger]}>
            {item.title}
          </Text>
          {!item.danger && (
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          )}
        </Pressable>
      ))}
    </View>
  );
}

export function SupportCard() {
  return (
    <View style={styles.supportCard}>
      <Text style={styles.supportTitle}>Нужна помощь?</Text>
      <Text style={styles.supportText}>
        Наш менеджер ответит на любой технический вопрос в течение 5 минут.
      </Text>
      <Pressable style={styles.supportButton} onPress={() => showStub("Чат поддержки")}>
        <Text style={styles.supportButtonText}>Написать в чат</Text>
      </Pressable>
      <Ionicons name="chatbubble-ellipses-outline" size={64} color="rgba(255, 255, 255, 0.08)" />
    </View>
  );
}
