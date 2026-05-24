import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

export type ProfileActionIcon = ComponentProps<typeof Ionicons>["name"];

export type ActiveRental = {
  id: string;
  title: string;
  imageUrl: string;
  daysLeft: string;
  serialNumber: string;
  location: string;
  accessCode: string;
};

export type RentalHistoryItem = {
  id: string;
  title: string;
  date: string;
  box: string;
  amount: string;
  status: string;
  icon: ProfileActionIcon;
};

export type ProfileMenuItem = {
  id: string;
  title: string;
  icon: ProfileActionIcon;
  danger?: boolean;
};

export const activeRentals: ActiveRental[] = [
  {
    id: "bosch-gbh-228",
    title: "Перфоратор Bosch GBH 2-28",
    imageUrl:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
    daysLeft: "2 дня осталось",
    serialNumber: "№R8842-AX",
    location: "Бокс #014, ячейка 5",
    accessCode: "8824",
  },
  {
    id: "dewalt-laser",
    title: "Лазерный уровень DeWalt",
    imageUrl:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    daysLeft: "5 дней осталось",
    serialNumber: "№9102-BY",
    location: "Бокс #014, ячейка 2",
    accessCode: "4419",
  },
];

export const rentalHistory: RentalHistoryItem[] = [
  {
    id: "makita-grinder",
    title: "Углошлифовальная машина Makita",
    date: "Завершено 12 Окт 2023",
    box: "Вернуто в бокс #014",
    amount: "1,200 ₽",
    status: "Возвращено",
    icon: "construct-outline",
  },
  {
    id: "honda-generator",
    title: "Бензиновый генератор Honda",
    date: "Завершено 05 Окт 2023",
    box: "Вернуто в бокс #008",
    amount: "4,500 ₽",
    status: "Возвращено",
    icon: "battery-charging-outline",
  },
];

export const profileMenuItems: ProfileMenuItem[] = [
  {
    id: "personal",
    title: "Личные данные",
    icon: "person-outline",
  },
  {
    id: "payments",
    title: "Способы оплаты",
    icon: "card-outline",
  },
  {
    id: "security",
    title: "Безопасность",
    icon: "shield-checkmark-outline",
  },
  {
    id: "logout",
    title: "Выйти",
    icon: "log-out-outline",
    danger: true,
  },
];
