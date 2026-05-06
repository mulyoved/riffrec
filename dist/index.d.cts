import * as React$1 from 'react';
import { ReactNode } from 'react';
import { R as RiffrecConfig, S as SessionResult, U as UseRiffrecResult, a as RiffrecDisplayMediaOptions, b as RiffrecDisplayMediaVideo } from './types-B0I7GyrA.cjs';
export { A as ArchiveReadyCallback, c as ArchiveReadyMetadata, C as CaptureOutputs, d as CaptureStartOptions, e as ClickEvent, f as ConsoleErrorEvent, E as ElementBoundingBox, g as ElementInfo, h as EventsJson, N as NavigationEvent, i as NetworkRequestEvent, j as RIFFREC_SCHEMA_VERSION, k as RiffrecContextValue, l as RiffrecEvent, m as RiffrecEventSink, n as RiffrecSchemaVersion, o as RiffrecStatus, p as RiffrecWriteMethod, q as SessionJson } from './types-B0I7GyrA.cjs';

interface RiffrecProviderProps extends RiffrecConfig {
    children?: ReactNode;
}
declare function RiffrecProvider({ children, displayMedia, displayMediaVideo, downloadNoticeTitle, downloadNoticeMessage, forceEnable, forceEnableParam, download, onArchiveReady, onError, sanitizeError }: RiffrecProviderProps): React$1.ReactElement;

interface RiffrecRecorderProps {
    className?: string;
    startLabel?: string;
    stopLabel?: string;
    disabledLabel?: string;
    consentTitle?: string;
    consentDescription?: ReactNode;
    consentLabel?: string;
    onSessionComplete?: (result: SessionResult | null) => void;
}
declare function RiffrecRecorder({ className, startLabel, stopLabel, disabledLabel, consentTitle, consentDescription, consentLabel, onSessionComplete }: RiffrecRecorderProps): React.ReactElement;

declare function useRiffrec(): UseRiffrecResult;

declare const DEFAULT_DISPLAY_MEDIA_VIDEO: RiffrecDisplayMediaVideo;
declare const DEFAULT_DISPLAY_MEDIA_OPTIONS: RiffrecDisplayMediaOptions;

export { DEFAULT_DISPLAY_MEDIA_OPTIONS, DEFAULT_DISPLAY_MEDIA_VIDEO, RiffrecConfig, RiffrecDisplayMediaOptions, RiffrecDisplayMediaVideo, RiffrecProvider, RiffrecRecorder, type RiffrecRecorderProps, SessionResult, UseRiffrecResult, useRiffrec };
