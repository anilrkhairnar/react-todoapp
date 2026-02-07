import { Colors } from "@/src/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

export default function PopupMenu({ trigger, items }) {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const triggerRef = useRef(null);
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  // Store timeout references for cleanup
  const timeoutRef = useRef();
  const animationRef = useRef();

  const openMenu = (e) => {
    // Measure trigger position
    triggerRef.current?.measure((x, y, width, height, pageX, pageY) => {
      setPosition({
        x: pageX + width - 150, // Align right edge with icon
        y: pageY + height + 4, // Below the icon
      });
      setVisible(true);
    });
  };

  const closeMenu = () => {
    // Stop any running animations
    animationRef.current?.stop();

    animationRef.current = Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 150,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]);

    animationRef.current.start(() => setVisible(false));
  };

  const handleItemPress = (onPress) => {
    closeMenu();

    // Clear previous timeout if exists
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Store timeout reference
    timeoutRef.current = setTimeout(onPress, 100);
  };

  useEffect(() => {
    if (visible) {
      // Animate in
      scaleAnim.setValue(0.8);
      opacityAnim.setValue(0);

      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 7,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  useEffect(() => {
    return () => {
      // Stop animations
      animationRef.current?.stop();

      // Clear timeouts
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Trigger */}
      <TouchableOpacity ref={triggerRef} onPress={openMenu} activeOpacity={0.7}>
        {trigger}
      </TouchableOpacity>

      {/* Menu Modal */}
      <Modal
        visible={visible}
        transparent
        animationType="none"
        onRequestClose={closeMenu}
      >
        {/* Backdrop - closes menu when tapped */}
        <Pressable style={styles.backdrop} onPress={closeMenu}>
          {/* Menu Container */}
          <Animated.View
            style={[
              styles.menu,
              {
                top: position.y,
                left: position.x,
                opacity: opacityAnim,
                transform: [
                  { scale: scaleAnim },
                  {
                    translateY: Animated.multiply(
                      scaleAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-10, 0],
                      }),
                      1,
                    ),
                  },
                ],
              },
            ]}
          >
            {items.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.menuItem,
                  index === 0 && styles.menuItemFirst,
                  index === items.length - 1 && styles.menuItemLast,
                ]}
                onPress={() => handleItemPress(item.onPress)}
                activeOpacity={0.7}
              >
                {item.icon && (
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={item.destructive ? Colors.error : Colors.textPrimary}
                  />
                )}
                <Text
                  style={[
                    styles.menuItemText,
                    item.destructive && styles.menuItemTextDestructive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
  },
  menu: {
    position: "absolute",
    backgroundColor: "#fff",
    borderRadius: 8,
    minWidth: 150,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  menuItemFirst: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  menuItemLast: {
    borderBottomWidth: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  menuItemText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  menuItemTextDestructive: {
    color: Colors.error,
  },
});
