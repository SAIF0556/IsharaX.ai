import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  PanResponder,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import {
  clampPan,
  doubleTapZoom,
  isDoubleTap,
  MIN_ZOOM,
  pinchZoom,
  touchDistance,
  type TapPoint,
} from '@/lib/zoom';

const TAP_MAX_MS = 250;
const TAP_MAX_MOVE = 10;
const ZOOM_ANIMATION_MS = 160;

export interface ZoomableViewProps {
  children: React.ReactNode;
  /** The picture or clip behind this changed: go back to 1×. */
  resetKey?: string | number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Fills its parent and lets the learner look closer at what is inside it: two fingers pinch
 * between 1× and 3×, a double tap jumps to 2× and back, and one finger pans a zoomed view.
 * A single finger at 1× is never taken, so a parent ScrollView still scrolls and taps still arrive.
 */
export function ZoomableView({ children, resetKey, style }: ZoomableViewProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const x = useRef(new Animated.Value(0)).current;
  const y = useRef(new Animated.Value(0)).current;
  const view = useRef({ zoom: 1, x: 0, y: 0, width: 0, height: 0 });
  const gesture = useRef({ fingers: 0, startZoom: 1, startDistance: 0, startX: 0, startY: 0, originX: 0, originY: 0, moved: false, startedAt: 0 });
  const lastTap = useRef<TapPoint | null>(null);

  const apply = (zoom: number, offsetX: number, offsetY: number) => {
    const v = view.current;
    v.zoom = zoom;
    v.x = clampPan(offsetX, v.width, zoom);
    v.y = clampPan(offsetY, v.height, zoom);
    scale.setValue(zoom);
    x.setValue(v.x);
    y.setValue(v.y);
  };

  const animateTo = (zoom: number) => {
    const v = view.current;
    v.zoom = zoom;
    v.x = clampPan(zoom === MIN_ZOOM ? 0 : v.x, v.width, zoom);
    v.y = clampPan(zoom === MIN_ZOOM ? 0 : v.y, v.height, zoom);
    Animated.parallel([
      Animated.timing(scale, { toValue: zoom, duration: ZOOM_ANIMATION_MS, useNativeDriver: false }),
      Animated.timing(x, { toValue: v.x, duration: ZOOM_ANIMATION_MS, useNativeDriver: false }),
      Animated.timing(y, { toValue: v.y, duration: ZOOM_ANIMATION_MS, useNativeDriver: false }),
    ]).start();
  };

  const responder = useMemo(() => {
    const rebase = (event: GestureResponderEvent) => {
      const touches = Array.from(event.nativeEvent.touches);
      const g = gesture.current;
      g.fingers = touches.length;
      g.startZoom = view.current.zoom;
      g.startX = view.current.x;
      g.startY = view.current.y;
      const [a, b] = touches;
      g.startDistance = a && b ? touchDistance(a, b) : 0;
      g.originX = a?.pageX ?? 0;
      g.originY = a?.pageY ?? 0;
    };
    const finish = (cancelled: boolean) => {
      const g = gesture.current;
      const wasTap = !cancelled && !g.moved && g.fingers === 1 && Date.now() - g.startedAt <= TAP_MAX_MS;
      g.fingers = 0;
      if (!wasTap) {
        return;
      }
      const tap: TapPoint = { at: Date.now(), x: g.originX, y: g.originY };
      if (isDoubleTap(lastTap.current, tap)) {
        lastTap.current = null;
        animateTo(doubleTapZoom(view.current.zoom));
      } else {
        lastTap.current = tap;
      }
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      // A parent ScrollView may take a one-finger drag at 1×; a pinch or a zoomed pan stays here.
      onPanResponderTerminationRequest: () => gesture.current.fingers < 2 && view.current.zoom <= MIN_ZOOM,
      onPanResponderGrant: event => {
        gesture.current.moved = false;
        gesture.current.startedAt = Date.now();
        rebase(event);
      },
      onPanResponderMove: event => {
        const g = gesture.current;
        const touches = Array.from(event.nativeEvent.touches);
        if (touches.length !== g.fingers) {
          rebase(event);
          g.moved = true;
          return;
        }
        const [a, b] = touches;
        if (a && b) {
          g.moved = true;
          apply(pinchZoom(g.startZoom, g.startDistance, touchDistance(a, b)), view.current.x, view.current.y);
        } else if (a) {
          const dx = a.pageX - g.originX;
          const dy = a.pageY - g.originY;
          if (Math.hypot(dx, dy) > TAP_MAX_MOVE) {
            g.moved = true;
          }
          if (g.moved && view.current.zoom > MIN_ZOOM) {
            apply(view.current.zoom, g.startX + dx, g.startY + dy);
          }
        }
      },
      onPanResponderRelease: () => finish(false),
      onPanResponderTerminate: () => finish(true),
    });
    // apply / animateTo only touch refs and Animated values, which never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    lastTap.current = null;
    apply(MIN_ZOOM, 0, 0);
    // apply only touches refs and Animated values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    view.current.width = width;
    view.current.height = height;
    apply(view.current.zoom, view.current.x, view.current.y);
  };

  return (
    <View style={[StyleSheet.absoluteFill, style]} onLayout={onLayout} {...responder.panHandlers}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX: x }, { translateY: y }, { scale }] }]}>
        {children}
      </Animated.View>
    </View>
  );
}
