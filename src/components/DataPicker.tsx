import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { Calendar, LocaleConfig } from "react-native-calendars";

LocaleConfig.locales["lv"] = {
  monthNames: [
    "Janvāris", "Februāris", "Marts",
    "Aprīlis", "Maijs", "Jūnijs",
    "Jūlijs", "Augusts", "Septembris",
    "Oktobris", "Novembris", "Decembris",
  ],
  monthNamesShort: [
    "Jan.", "Feb.", "Mar.", "Apr.",
    "Mai.", "Jūn.", "Jūl.", "Aug.",
    "Sep.", "Okt.", "Nov.", "Dec.",
  ],
  dayNames: [
    "Svētdiena", "Pirmdiena", "Otrdiena",
    "Trešdiena", "Ceturtdiena", "Piektdiena",
    "Sestdiena",
  ],
  dayNamesShort: [
    "Sv", "Pr", "Ot", "Tr", "Ce", "Pk", "Se",
  ],
  today: "Šodien",
};

LocaleConfig.defaultLocale = "lv";

type Props = {
  value: string;
  onChange: (date: string) => void;
};

export default function DatePicker({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setVisible(!visible)}
      >
        <Text style={styles.inputText}>
          {value || "Izvēlēties datumu"}
        </Text>

        <Text>📅</Text>
      </TouchableOpacity>

      {visible && (
        <Calendar
          initialDate={value || undefined}
          firstDay={1}
          onDayPress={(day) => {
            onChange(day.dateString);
            setVisible(false);
          }}
          markedDates={
            value
              ? {
                  [value]: {
                    selected: true,
                    selectedColor: "#2563EB",
                  },
                }
              : {}
          }
          theme={{
            todayTextColor: "#2563EB",
            arrowColor: "#2563EB",
            selectedDayBackgroundColor: "#2563EB",
            textMonthFontWeight: "bold",
          }}
          style={styles.calendar}
        />
      )}

      {value !== "" && (
        <TouchableOpacity
          onPress={() => {
            onChange("");
            setVisible(false);
          }}
        >
          <Text style={styles.clearText}>
            Noņemt termiņu
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  inputText: {
    color: "#334155",
    fontSize: 16,
  },
  calendar: {
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    overflow: "hidden",
  },
  clearText: {
    color: "#64748B",
    marginTop: 10,
    paddingVertical: 6,
  },
});