import { ReactNode } from 'react';
import { k as RiffrecContextValue } from './types-B0I7GyrA.cjs';
export { A as ArchiveReadyCallback, c as ArchiveReadyMetadata, C as CaptureOutputs, d as CaptureStartOptions, e as ClickEvent, f as ConsoleErrorEvent, E as ElementBoundingBox, g as ElementInfo, h as EventsJson, N as NavigationEvent, i as NetworkRequestEvent, j as RIFFREC_SCHEMA_VERSION, R as RiffrecConfig, a as RiffrecDisplayMediaOptions, b as RiffrecDisplayMediaVideo, l as RiffrecEvent, m as RiffrecEventSink, n as RiffrecSchemaVersion, o as RiffrecStatus, p as RiffrecWriteMethod, q as SessionJson, S as SessionResult, U as UseRiffrecResult } from './types-B0I7GyrA.cjs';

declare function RiffrecProvider({ children }: {
    children?: ReactNode;
}): ReactNode;
declare function useRiffrec(): RiffrecContextValue;
declare function RiffrecRecorder(): null;

export { RiffrecContextValue, RiffrecProvider, RiffrecRecorder, useRiffrec };
