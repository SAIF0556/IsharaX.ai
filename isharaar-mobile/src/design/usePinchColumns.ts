import { useMemo, useRef, useState } from 'react';
import { PanResponder, type GestureResponderEvent } from 'react-native';
import { pinchColumns, touchDistance } from '@/lib/zoom';

/**
 * Pinch a picture grid: spread two fingers for bigger pictures (fewer columns), pinch in for
 * more of them. One finger is never taken, so the list still scrolls and tiles still open.
 * The columns change once, when the fingers lift, so the grid does not reflow under them.
 */
export function usePinchColumns(initial: number, min: number, max: number) {
  const [columns, setColumns] = useState(initial);
  const columnsRef = useRef(initial);
  columnsRef.current = columns;
  const pinch = useRef({ startDistance: 0, startColumns: initial, columns: initial });

  const panHandlers = useMemo(() => {
    const twoFingers = (event: GestureResponderEvent) => event.nativeEvent.touches.length === 2;
    const commit = () => setColumns(pinch.current.columns);
    return PanResponder.create({
      onStartShouldSetPanResponderCapture: twoFingers,
      onMoveShouldSetPanResponderCapture: twoFingers,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: event => {
        const [a, b] = Array.from(event.nativeEvent.touches);
        pinch.current = {
          startDistance: a && b ? touchDistance(a, b) : 0,
          startColumns: columnsRef.current,
          columns: columnsRef.current,
        };
      },
      onPanResponderMove: event => {
        const [a, b] = Array.from(event.nativeEvent.touches);
        if (event.nativeEvent.touches.length !== 2 || !a || !b || pinch.current.startDistance <= 0) {
          return;
        }
        pinch.current.columns = pinchColumns(
          pinch.current.startColumns,
          touchDistance(a, b) / pinch.current.startDistance,
          min,
          max,
        );
      },
      onPanResponderRelease: commit,
      onPanResponderTerminate: commit,
    }).panHandlers;
  }, [min, max]);

  return { columns, panHandlers };
}
