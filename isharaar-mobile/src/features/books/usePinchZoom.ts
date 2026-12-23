/**
 * Two-finger pinch zoom for a page that lays itself out at a zoomed width: the book reader and a
 * gallery photo in the scanner. While two fingers are down the page is only scaled visually
 * (cheap); the real zoom, which relays the page out, is committed once when they lift.
 * Only a two-finger touch is captured: one finger keeps scrolling, panning and tapping words.
 */
import { useMemo, useRef, useState } from 'react';
import { PanResponder, type GestureResponderEvent } from 'react-native';
import { clampZoom, pinchZoom, touchDistance } from '@/features/books/zoom';

export function usePinchZoom() {
  const [zoom, setZoom] = useState<number>(1);
  const [pinchScale, setPinchScale] = useState(1);
  const zoomRef = useRef(1);
  zoomRef.current = zoom;
  const pinch = useRef({ startDistance: 0, startZoom: 1, zoom: 1 });

  const responder = useMemo(() => {
    const twoFingers = (e: GestureResponderEvent) => e.nativeEvent.touches.length === 2;
    const commit = () => {
      setPinchScale(1);
      setZoom(clampZoom(pinch.current.zoom));
    };
    return PanResponder.create({
      onStartShouldSetPanResponderCapture: twoFingers,
      onMoveShouldSetPanResponderCapture: twoFingers,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: e => {
        const [a, b] = Array.from(e.nativeEvent.touches);
        pinch.current = {
          startDistance: a && b ? touchDistance(a, b) : 0,
          startZoom: zoomRef.current,
          zoom: zoomRef.current,
        };
      },
      onPanResponderMove: e => {
        const [a, b] = Array.from(e.nativeEvent.touches);
        if (e.nativeEvent.touches.length !== 2 || !a || !b) {
          return;
        }
        const next = pinchZoom(pinch.current.startZoom, pinch.current.startDistance, touchDistance(a, b));
        pinch.current.zoom = next;
        setPinchScale(next / pinch.current.startZoom);
      },
      onPanResponderRelease: commit,
      onPanResponderTerminate: commit,
    });
  }, []);

  return { zoom, setZoom, pinchScale, panHandlers: responder.panHandlers };
}
