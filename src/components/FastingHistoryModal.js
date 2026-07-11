import {
    FlatList,
    Modal,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import HistoryCard from "./HistoryCard";

export default function FastingHistoryModal({
  visible,
  onClose,
  pastFasts,
  colors,
  onDeleteFast,
}) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Text style={[styles.title, { color: colors.text }]}>
            All Past Fasts
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={[styles.closeText, { color: colors.error }]}>
              Close
            </Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={pastFasts}
          keyExtractor={(item, index) => item.id || index.toString()}
          renderItem={({ item }) => (
            <HistoryCard
              fastData={item}
              colors={colors}
              onDelete={onDeleteFast}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
  },
  title: { fontSize: 22, fontWeight: "bold" },
  closeBtn: { padding: 8 },
  closeText: { fontSize: 16, fontWeight: "bold" },
  list: { padding: 20 },
});
