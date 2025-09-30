// FIX: Add React and ReactDOM imports to solve UMD global errors.
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';

// All React components have been bundled into this single file for easy execution from index.html.

// ========= From components/icons/ArrowPathIcon.tsx =========
const ArrowPathIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-4.991-2.691V5.25a3 3 0 00-3-3L12 7.25M3.985 8.25l3.182 3.182a8.25 8.25 0 0111.667 0l3.182-3.182" />
  </svg>
);

// ========= From components/icons/DownloadIcon.tsx =========
const DownloadIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
  </svg>
);

// ========= From components/icons/FilmIcon.tsx =========
const FilmIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
    />
  </svg>
);

// ========= From components/icons/FullscreenEnterIcon.tsx =========
const FullscreenEnterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
  </svg>
);

// ========= From components/icons/FullscreenExitIcon.tsx =========
const FullscreenExitIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5M15 15l5.25 5.25" />
  </svg>
);

// ========= From components/icons/InfoIcon.tsx =========
const InfoIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);

// ========= From components/icons/PauseIcon.tsx =========
const PauseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3zm7.5 0a.75.75 0 00-.75.75v12a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-12a.75.75 0 00-.75-.75h-3z" clipRule="evenodd" />
  </svg>
);

// ========= From components/icons/PlayIcon.tsx =========
const PlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
  </svg>
);

// ========= From components/icons/SpinnerIcon.tsx =========
const SpinnerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" {...props}>
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

// ========= From components/icons/UploadIcon.tsx =========
const UploadIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
  </svg>
);

// ========= From components/icons/VolumeHighIcon.tsx =========
const VolumeHighIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.348 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.944.945 2.56.276 2.56-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 01-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z" />
    <path d="M15.932 7.757a.75.75 0 011.061 0 6 6 0 010 8.486.75.75 0 01-1.06-1.061 4.5 4.5 0 000-6.364.75.75 0 010-1.06z" />
  </svg>
);

// ========= From components/icons/VolumeMuteIcon.tsx =========
const VolumeMuteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.348 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.944.945 2.56.276 2.56-1.06V4.06zM18.28 15.28a.75.75 0 001.06-1.06l-2.02-2.02 2.02-2.02a.75.75 0 00-1.06-1.06L17.22 11.16l-2.02-2.02a.75.75 0 00-1.06 1.06l2.02 2.02-2.02 2.02a.75.75 0 101.06 1.06l2.02-2.02 2.02 2.02z" />
  </svg>
);

// ========= From components/UrlInputModal.tsx =========
const UrlInputModal = ({ isOpen, onClose, onLoadUrl }: { isOpen: boolean; onClose: () => void; onLoadUrl: (url: string) => void; }) => {
    const [url, setUrl] = React.useState('');

    React.useEffect(() => {
        if (isOpen) {
            setUrl(''); // Reset URL on open
        }
    }, [isOpen]);

    React.useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }
    
    const handleSubmit = () => {
        if(url.trim()){
            onLoadUrl(url.trim());
        }
    };
    
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 transition-opacity"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-gray-800 rounded-lg p-8 shadow-2xl w-full max-w-lg relative"
                onClick={e => e.stopPropagation()}
            >
                <h2 className="text-2xl font-bold mb-4 text-white">Load Video from URL</h2>
                <p className="text-gray-400 mb-6">Enter a direct video URL to load it into the player.</p>
                
                <div className="space-y-4">
                    <input 
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="https://example.com/video.mp4"
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        autoFocus
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={!url.trim()}
                        className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-lg font-semibold transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Load from URL
                    </button>
                </div>

                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    aria-label="Close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

// ========= From components/Waveform.tsx =========
const PADDING_SECONDS = 4;

const Waveform = ({
    audioBuffer1,
    duration1,
    currentTime1,
    audioBuffer2,
    duration2,
    currentTime2,
    timeWindowSeconds = 4,
    volume1 = 1,
    volume2 = 1,
    error1,
    error2,
    loadingMessage1,
    loadingMessage2,
}: {
    audioBuffer1?: AudioBuffer | null;
    duration1?: number;
    currentTime1?: number;
    audioBuffer2?: AudioBuffer | null;
    duration2?: number;
    currentTime2?: number;
    timeWindowSeconds?: number;
    volume1?: number;
    volume2?: number;
    error1?: string | null;
    error2?: string | null;
    loadingMessage1?: string | null;
    loadingMessage2?: string | null;
}) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const [processedData1, setProcessedData1] = React.useState<Float32Array | null>(null);
    const [processedData2, setProcessedData2] = React.useState<Float32Array | null>(null);
    const [isProcessing1, setIsProcessing1] = React.useState(false);
    const [isProcessing2, setIsProcessing2] = React.useState(false);
    const animationFrameRef = React.useRef<number | null>(null);

    const processAudio = React.useCallback(async (
        buffer: AudioBuffer, 
        setProcessedData: React.Dispatch<React.SetStateAction<Float32Array | null>>,
        setIsProcessing: React.Dispatch<React.SetStateAction<boolean>>
    ) => {
        setIsProcessing(true);
        setProcessedData(null);

        const rawData = buffer.getChannelData(0);
        const totalSamples = rawData.length;
        const pointsPerSecond = 30;
        
        const targetPoints = Math.floor(buffer.duration * pointsPerSecond);
        const samplesPerPoint = Math.floor(totalSamples / targetPoints);
        const normalizedData = new Float32Array(targetPoints);
        
        if (samplesPerPoint > 0) {
            let maxPeak = 0;
            for (let i = 0; i < targetPoints; i++) {
                const start = i * samplesPerPoint;
                const end = start + samplesPerPoint;
                let max = 0;
                for (let j = start; j < end; j++) {
                    const sample = Math.abs(rawData[j]);
                    if (sample > max) max = sample;
                }
                if (max > maxPeak) maxPeak = max;
            }

            if (maxPeak > 0) {
                for (let i = 0; i < targetPoints; i++) {
                    const start = i * samplesPerPoint;
                    const end = start + samplesPerPoint;
                    let max = 0;
                    for (let j = start; j < end; j++) {
                        const sample = Math.abs(rawData[j]);
                        if (sample > max) max = sample;
                    }
                    normalizedData[i] = max / maxPeak;
                }
            }
        }
        
        const paddingPoints = Math.floor(PADDING_SECONDS * pointsPerSecond);
        const paddedData = new Float32Array(paddingPoints + targetPoints + paddingPoints);
        paddedData.set(normalizedData, paddingPoints);

        setProcessedData(paddedData);
        setIsProcessing(false);
    }, []);

    React.useEffect(() => {
        if (audioBuffer1) {
            processAudio(audioBuffer1, setProcessedData1, setIsProcessing1);
        } else {
            setProcessedData1(null);
        }
    }, [audioBuffer1, processAudio]);

    React.useEffect(() => {
        if (audioBuffer2) {
            processAudio(audioBuffer2, setProcessedData2, setIsProcessing2);
        } else {
            setProcessedData2(null);
        }
    }, [audioBuffer2, processAudio]);

    const draw = React.useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
        }

        const width = canvas.width / dpr;
        const height = canvas.height / dpr;

        ctx.clearRect(0, 0, width, height);

        const drawWave = (
            processedData: Float32Array,
            waveDuration: number,
            waveCurrentTime: number,
            color: string
        ) => {
            if (!processedData || waveDuration <= 0) return;

            const effectiveDuration = waveDuration + 2 * PADDING_SECONDS;
            const effectiveCurrentTime = waveCurrentTime + PADDING_SECONDS;

            const baselineY = height;
            ctx.lineWidth = 2;
            ctx.strokeStyle = color;

            const windowSeconds = timeWindowSeconds!;
            const pointsPerSecond = processedData.length / effectiveDuration;
            const windowInPoints = windowSeconds * pointsPerSecond;
            
            const centerPoint = effectiveCurrentTime * pointsPerSecond;
            const windowStartPoint = centerPoint - (windowInPoints / 2);

            ctx.beginPath();
            for (let x = 0; x < width; x++) {
                const dataPoint = windowStartPoint + (x / width) * windowInPoints;

                const index0 = Math.floor(dataPoint);
                const index1 = index0 + 1;
                const fraction = dataPoint - index0;

                const amp0 = (index0 >= 0 && index0 < processedData.length) ? processedData[index0] : 0;
                const amp1 = (index1 >= 0 && index1 < processedData.length) ? processedData[index1] : 0;
                
                const interpolatedAmplitude = amp0 + (amp1 - amp0) * fraction;
                
                if (interpolatedAmplitude > 0.005) { // Optimization: don't draw tiny lines
                    const y = interpolatedAmplitude * baselineY;
                    ctx.moveTo(x + 0.5, baselineY);
                    ctx.lineTo(x + 0.5, baselineY - y);
                }
            }
            ctx.stroke();
        };

        const isComposite = processedData1 && processedData2;
        if (isComposite) {
             ctx.globalCompositeOperation = 'lighter';
        }

        if (processedData1 && audioBuffer1 && duration1 !== undefined && currentTime1 !== undefined && volume1! > 0) {
            drawWave(processedData1, duration1, currentTime1, '#60a5fa');
        }

        if (processedData2 && audioBuffer2 && duration2 !== undefined && currentTime2 !== undefined && volume2! > 0) {
             drawWave(processedData2, duration2, currentTime2, '#facc15');
        }

        if (isComposite) {
            ctx.globalCompositeOperation = 'source-over';
        }

        ctx.strokeStyle = '#f87171';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(width / 2 + 0.5, 0);
        ctx.lineTo(width / 2 + 0.5, height);
        ctx.stroke();

    }, [
        processedData1, processedData2, 
        duration1, currentTime1, 
        duration2, currentTime2, 
        audioBuffer1, audioBuffer2,
        timeWindowSeconds,
        volume1, volume2
    ]);

    React.useEffect(() => {
        const renderLoop = () => {
            draw();
            animationFrameRef.current = requestAnimationFrame(renderLoop);
        };

        if (processedData1 || processedData2) {
            animationFrameRef.current = requestAnimationFrame(renderLoop);
        } else {
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    const dpr = window.devicePixelRatio || 1;
                    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
                }
            }
        }

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [processedData1, processedData2, draw]);
    
    const isProcessing = isProcessing1 || isProcessing2;
    const hasProcessedData = processedData1 || processedData2;
    const hasLoadingMessage = loadingMessage1 || loadingMessage2;
    const hasError = error1 || error2;
    const placeholderMessage = loadingMessage1 || loadingMessage2 || error1 || error2 || "Load a video to see the waveform.";
    
    return (
        <div className="w-full h-full relative overflow-hidden rounded-lg bg-gray-800">
            <canvas ref={canvasRef} className="w-full h-full" />
            {(isProcessing || hasLoadingMessage) && !hasProcessedData && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm">
                    <p className="text-white animate-pulse">{hasLoadingMessage ? placeholderMessage : "Processing waveform..."}</p>
                </div>
            )}
            {!isProcessing && !hasProcessedData && !hasLoadingMessage && (
                 <div className="absolute inset-0 flex items-center justify-center p-4">
                    <p className="text-gray-400 text-sm flex items-center justify-center gap-2 text-center">
                        <InfoIcon className="w-5 h-5 flex-shrink-0"/>
                        <span>{placeholderMessage}</span>
                    </p>
                </div>
            )}
        </div>
    );
};

// ========= From components/VideoPlayer.tsx =========
// FIX: Define interfaces for VideoPlayer props and handle to fix type errors.
interface VideoPlayerProps {
    src: string | null;
    onFileUpload: () => void;
    onUrlLoad: () => void;
    onFileDrop: (file: File) => void;
    isPlaying: boolean;
    onLoaded: (duration: number) => void;
    onReady: () => void;
    globalCurrentTime: number;
    volume: number;
    onVolumeChange: (volume: number) => void;
    offset: number;
    isLeader: boolean;
    useCrossOrigin?: boolean;
    crossOriginAttempt: 'anonymous' | 'none';
    onCorsError: () => void;
    className?: string;
}

interface VideoPlayerHandle {
    play: () => void;
    pause: () => void;
    seek: (time: number) => Promise<void>;
    getCurrentTime: () => number;
    getVideoElement: () => HTMLVideoElement | null;
}

const VideoPlayer = React.forwardRef<VideoPlayerHandle, VideoPlayerProps>(({
    src,
    onFileUpload,
    onUrlLoad,
    onFileDrop,
    isPlaying,
    onLoaded,
    onReady,
    globalCurrentTime,
    volume,
    onVolumeChange,
    offset,
    isLeader,
    useCrossOrigin = true,
    crossOriginAttempt,
    onCorsError,
    className = '',
}, ref) => {
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = React.useState(false);
    const [isReady, setIsReady] = React.useState(false);
    const [isDragging, setIsDragging] = React.useState(false);
    const lastVolumeRef = React.useRef(volume);

    React.useEffect(() => {
        if (volume > 0) {
            lastVolumeRef.current = volume;
        }
    }, [volume]);

    React.useEffect(() => {
        setIsReady(false);
    }, [src]);

    React.useImperativeHandle(ref, () => ({
        play: () => {
            const video = videoRef.current;
            if (!video || !isReady) return;
            video.play().catch(error => {
                if (error.name !== 'AbortError') {
                    console.error("Video play failed:", error);
                }
            });
        },
        pause: () => {
            videoRef.current?.pause();
        },
        seek: (time) => {
            // FIX: Specify Promise<void> for promises that resolve with no value.
            return new Promise<void>((resolve) => {
                const video = videoRef.current;
                if (!video || !isReady || isNaN(video.duration)) {
                    resolve();
                    return;
                }

                const handleSeeked = () => {
                    video.removeEventListener('seeked', handleSeeked);
                    resolve();
                };

                video.addEventListener('seeked', handleSeeked);
                video.currentTime = Math.max(0, Math.min(time, video.duration));
            });
        },
        getCurrentTime: () => {
            return videoRef.current?.currentTime ?? 0;
        },
        getVideoElement: () => videoRef.current,
    }));

    React.useEffect(() => {
        const video = videoRef.current;
        if (isLeader || !video || video.seeking || !isReady) return;

        const targetTime = globalCurrentTime + offset;

        if (targetTime < 0) {
            if (!video.paused) video.pause();
            if (video.currentTime !== 0) video.currentTime = 0;
            return;
        }
        
        if (video.paused && isPlaying) {
             video.play().catch(error => {
                if (error.name !== 'AbortError') console.error("Follower play failed:", error);
            });
        }
        
        if (!isPlaying) return;

        const drift = video.currentTime - targetTime;
        
        if (Math.abs(drift) > 0.15) {
            video.currentTime = targetTime;
        }
    }, [globalCurrentTime, offset, isPlaying, isLeader, isReady]);

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.volume = volume;
            videoRef.current.muted = volume === 0;
        }
    }, [volume]);

    React.useEffect(() => {
        const video = videoRef.current;
        if (!video || !isReady) return;

        if (isPlaying) {
            if (isLeader || (globalCurrentTime + offset >= 0)) {
                video.play().catch(error => {
                    if (error.name !== 'AbortError') console.error("Play failed:", error);
                });
            }
        } else {
            video.pause();
        }
    }, [isPlaying, isLeader, globalCurrentTime, offset, isReady]); 

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setIsReady(true);
            onLoaded(videoRef.current.duration);
            onReady();
        }
    };
    
    const handleVideoError = () => {
        const video = videoRef.current;
        if (video && video.error) {
            console.error("Video Error:", `Code ${video.error.code}`, video.error.message);
            if (useCrossOrigin && crossOriginAttempt === 'anonymous') {
                console.log("CORS-related error detected. Retrying without 'crossOrigin'.");
                onCorsError();
            }
        }
    };

    const handleVolumeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        onVolumeChange(newVolume);
    };

    const toggleMute = () => {
        if (volume > 0) {
            onVolumeChange(0);
        } else {
            onVolumeChange(lastVolumeRef.current > 0 ? lastVolumeRef.current : 0.5);
        }
    };

    const toggleFullscreen = () => {
        if (!containerRef.current) return;

        if (!document.fullscreenElement) {
            containerRef.current.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            document.exitFullscreen();
        }
    };

    React.useEffect(() => {
        const handler = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', handler);
        return () => document.removeEventListener('fullscreenchange', handler);
    }, []);
    
    const formatTime = (timeInSeconds: number) => {
        if (isNaN(timeInSeconds) || timeInSeconds < 0) return '00:00';
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('video/')) {
            onFileDrop(file);
        }
    };

    const localTime = videoRef.current?.currentTime ?? 0;
    const duration = videoRef.current?.duration ?? 0;

    return (
        <div 
            ref={containerRef}
            className={`relative w-full aspect-video bg-black rounded-lg overflow-hidden ${className}`}
            onDragEnter={handleDragOver}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <video
                key={`${src}-${crossOriginAttempt}`}
                ref={videoRef}
                src={src ?? undefined}
                crossOrigin={useCrossOrigin && crossOriginAttempt === 'anonymous' ? 'anonymous' : undefined}
                onLoadedMetadata={handleLoadedMetadata}
                onError={handleVideoError}
                className="w-full h-full object-contain"
                onDoubleClick={toggleFullscreen}
                playsInline
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"></div>

             {isDragging && (
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center pointer-events-none z-10 transition-opacity">
                    <div className="text-center p-6 border-2 border-dashed border-white rounded-lg">
                        <p className="text-xl font-semibold text-white">Drop to Replace Video</p>
                    </div>
                </div>
             )}

             <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
                <div className="flex-1" />
                <div className="flex items-center gap-3 text-white">
                    <button onClick={onFileUpload} className="p-1 pointer-events-auto" title="Upload from computer">
                        <UploadIcon className="w-6 h-6"/>
                    </button>
                     <button onClick={onUrlLoad} className="p-1 pointer-events-auto" title="Load from URL">
                        <DownloadIcon className="w-6 h-6"/>
                    </button>
                    <button onClick={toggleFullscreen} className="p-1 pointer-events-auto" title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
                        {isFullscreen ? <FullscreenExitIcon className="w-6 h-6"/> : <FullscreenEnterIcon className="w-6 h-6" />}
                    </button>
                </div>
             </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
                <div className="flex items-center gap-3 text-white pointer-events-auto w-full">
                    <span className="text-xs font-mono">{formatTime(localTime)}</span>
                    <div className="flex-grow"></div>
                    <button onClick={toggleMute} aria-label={volume === 0 ? "Unmute" : "Mute"}>
                        {volume === 0 ? <VolumeMuteIcon className="w-6 h-6"/> : <VolumeHighIcon className="w-6 h-6"/>}
                    </button>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volume}
                        onChange={handleVolumeInputChange}
                        className="w-24 h-1 bg-gray-500 rounded-lg appearance-none cursor-pointer"
                    />
                     <span className="text-xs font-mono w-12 text-right">{formatTime(duration)}</span>
                </div>
            </div>
        </div>
    );
});

// ========= From App.tsx =========
type PendingSeek = {
    slot: 'video1' | 'video2';
    time: number;
    resumePlay: boolean;
};

const App = () => {
    // State for Videos
    const [video1Src, setVideo1Src] = React.useState<string | null>(null);
    const [video2Src, setVideo2Src] = React.useState<string | null>(null);
    const [video1Duration, setVideo1Duration] = React.useState(0);
    const [video2Duration, setVideo2Duration] = React.useState(0);
    const [activeUploader, setActiveUploader] = React.useState<'video1' | 'video2' | null>(null);
    const [videoOffsets, setVideoOffsets] = React.useState<[number, number]>([0, 0]);
    const [videoOffsetStrings, setVideoOffsetStrings] = React.useState<[string, string]>(['0', '0']);
    const [audioBuffer1, setAudioBuffer1] = React.useState<AudioBuffer | null>(null);
    const [audioBuffer2, setAudioBuffer2] = React.useState<AudioBuffer | null>(null);
    const [waveformError1, setWaveformError1] = React.useState<string | null>(null);
    const [waveformError2, setWaveformError2] = React.useState<string | null>(null);
    const [waveformLoadingMessage1, setWaveformLoadingMessage1] = React.useState<string | null>(null);
    const [waveformLoadingMessage2, setWaveformLoadingMessage2] = React.useState<string | null>(null);
    const [video1CrossOrigin, setVideo1CrossOrigin] = React.useState<'anonymous' | 'none'>('anonymous');
    const [video2CrossOrigin, setVideo2CrossOrigin] = React.useState<'anonymous' | 'none'>('anonymous');
    
    // Global Player State
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [globalCurrentTime, setGlobalCurrentTime] = React.useState(0);
    const [volumes, setVolumes] = React.useState<[number, number]>([0.5, 0.5]);
    
    // Lock to prevent concurrent seeking operations
    const [isSeeking, setIsSeeking] = React.useState(false);
    
    // UI State
    const [isUrlModalOpen, setIsUrlModalOpen] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState<{slot: 'video1' | 'video2' | null, status: boolean}>({slot: null, status: false});
    const [pendingSeek, setPendingSeek] = React.useState<PendingSeek | null>(null);
    const [isDraggingOver, setIsDraggingOver] = React.useState<'video1' | 'video2' | null>(null);


    // Refs for imperative control
    const videoPlayer1Ref = React.useRef<VideoPlayerHandle>(null);
    const videoPlayer2Ref = React.useRef<VideoPlayerHandle>(null);
    const wasPlayingBeforeSeek = React.useRef(false);
    const audioContextRef = React.useRef<AudioContext | null>(null);

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const seekbarRef = React.useRef<HTMLInputElement>(null);
    const animationFrameRef = React.useRef<number | undefined>(undefined);

    const rawMaxDuration = Math.max(video1Duration, video2Duration, 0);
    const effectiveMaxDuration = Math.max(video1Duration - videoOffsets[0], video2Duration - videoOffsets[1], 0);
    const maxDuration = Math.max(rawMaxDuration, effectiveMaxDuration);

    React.useEffect(() => {
        try {
            // FIX: Cast window to `any` to access non-standard `webkitAudioContext`.
             audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser.", e);
        }
       
        return () => {
            audioContextRef.current?.close();
        };
    }, []);
    
    const handlePlayerReady = React.useCallback((slot: 'video1' | 'video2') => {
        if (pendingSeek && pendingSeek.slot === slot) {
            const playerRef = slot === 'video1' ? videoPlayer1Ref : videoPlayer2Ref;
            playerRef.current?.seek(pendingSeek.time).then(() => {
                if (pendingSeek.resumePlay) {
                    setIsPlaying(true);
                }
            });
            setPendingSeek(null);
        }
    }, [pendingSeek]);

    const loadAndProcessVideo = async (url: string, targetUploader: 'video1' | 'video2') => {
        setIsLoading({ slot: targetUploader, status: true });
        setIsPlaying(false);
        setGlobalCurrentTime(0);
    
        const index = targetUploader === 'video1' ? 0 : 1;
    
        // Revoke old blob URL if it exists
        if (index === 0 && video1Src?.startsWith('blob:')) URL.revokeObjectURL(video1Src);
        if (index === 1 && video2Src?.startsWith('blob:')) URL.revokeObjectURL(video2Src);
    
        // Prepare state setters for the target slot
        const setSrc = index === 0 ? setVideo1Src : setVideo2Src;
        const setAudioBuffer = index === 0 ? setAudioBuffer1 : setAudioBuffer2;
        const setWaveformError = index === 0 ? setWaveformError1 : setWaveformError2;
        const setDuration = index === 0 ? setVideo1Duration : setVideo2Duration;
        const setLoadingMessage = index === 0 ? setWaveformLoadingMessage1 : setWaveformLoadingMessage2;
        const setCrossOrigin = index === 0 ? setVideo1CrossOrigin : setVideo2CrossOrigin;
    
        setAudioBuffer(null);
        setWaveformError(null);
        setDuration(0);
        setLoadingMessage(null);
        setCrossOrigin('anonymous');
        setSrc(url);
    
        if (url.startsWith('blob:')) { // Logic for local files
            try {
                const response = await fetch(url);
                const arrayBuffer = await response.arrayBuffer();
                if (audioContextRef.current) {
                    const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer);
                    setAudioBuffer(audioBuffer);
                }
            } catch (error) {
                 console.error("Error processing blob audio:", error);
                 setWaveformError("Could not process audio from local file.");
            } finally {
                setIsLoading({ slot: null, status: false });
            }
            return;
        }
    
        setLoadingMessage("Downloading waveform in background...");
        setIsLoading({ slot: null, status: false });
    
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const arrayBuffer = await response.arrayBuffer();
            
            if (audioContextRef.current) {
                const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer.slice(0));
                
                const playerRef = index === 0 ? videoPlayer1Ref : videoPlayer2Ref;
                const preservedTime = playerRef.current?.getCurrentTime() ?? 0;
                const wasPlaying = isPlaying;
    
                if (wasPlaying) setIsPlaying(false);
    
                const contentType = response.headers.get('content-type') || 'video/mp4';
                const blob = new Blob([arrayBuffer], { type: contentType });
                const blobUrl = URL.createObjectURL(blob);
                
                setPendingSeek({ slot: targetUploader, time: preservedTime, resumePlay: wasPlaying });
                
                setAudioBuffer(audioBuffer);
                setWaveformError(null);
                setLoadingMessage(null);
                setSrc(blobUrl);
            }
        } catch (error) {
            console.warn(`Could not fetch video for waveform analysis (likely CORS).`, error);
            setWaveformError("Waveform unavailable due to server security policy (CORS).");
            setLoadingMessage(null);
        }
    };
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && activeUploader) {
            const fileUrl = URL.createObjectURL(file);
            loadAndProcessVideo(fileUrl, activeUploader);
        }
        if(event.target) event.target.value = ''; 
        setActiveUploader(null);
    };

    const handleFileDrop = (file: File, slot: 'video1' | 'video2') => {
        if (file && file.type.startsWith('video/')) {
            const fileUrl = URL.createObjectURL(file);
            loadAndProcessVideo(fileUrl, slot);
        } else {
            console.warn("Invalid file type dropped:", file.type);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>, slot: 'video1' | 'video2') => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(slot);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(null);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, slot: 'video1' | 'video2') => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(null);
        const file = e.dataTransfer.files?.[0];
        if (file) {
            handleFileDrop(file, slot);
        }
    };
    
    const handleUrlSubmit = (url: string) => {
        if (url && activeUploader) {
            loadAndProcessVideo(url, activeUploader);
        }
        setIsUrlModalOpen(false);
    };
    
    const handleUploadClick = (videoSlot: 'video1' | 'video2') => {
        setActiveUploader(videoSlot);
        fileInputRef.current?.click();
    };
    
    const handleUrlClick = (videoSlot: 'video1' | 'video2') => {
        setActiveUploader(videoSlot);
        setIsUrlModalOpen(true);
    };

    const handleMouseDownOnSeekBar = () => {
        if (!video1Src && !video2Src) return;
        wasPlayingBeforeSeek.current = isPlaying;
        if (isPlaying) {
            setIsPlaying(false);
        }
    };

    const handleSeekBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (maxDuration <= 0) return;
    
        const seekTime = (parseFloat(e.target.value) / 100) * maxDuration;
        setGlobalCurrentTime(seekTime);
        
        if (videoPlayer1Ref.current) {
            videoPlayer1Ref.current.seek(seekTime + videoOffsets[0]);
        }
        if (videoPlayer2Ref.current) {
            videoPlayer2Ref.current.seek(seekTime + videoOffsets[1]);
        }
    };

    const handleMouseUpOnSeekBar = async (e: React.MouseEvent<HTMLInputElement> | React.TouchEvent<HTMLInputElement>) => {
        if (maxDuration <= 0 || isSeeking) return;
    
        setIsSeeking(true);
        const target = e.target as HTMLInputElement;
        const seekTime = (parseFloat(target.value) / 100) * maxDuration;
        setGlobalCurrentTime(seekTime);
    
        const seekPromises: Promise<void>[] = [];
        if (videoPlayer1Ref.current) {
            seekPromises.push(videoPlayer1Ref.current.seek(seekTime + videoOffsets[0]));
        }
        if (videoPlayer2Ref.current) {
            seekPromises.push(videoPlayer2Ref.current.seek(seekTime + videoOffsets[1]));
        }
    
        await Promise.all(seekPromises);
    
        if (wasPlayingBeforeSeek.current) {
            setIsPlaying(true);
        }
        wasPlayingBeforeSeek.current = false;
        
        setIsSeeking(false);
    };

    const togglePlayPause = async () => {
        if ((!video1Src && !video2Src) || isSeeking) return;

        const newIsPlaying = !isPlaying;

        if (newIsPlaying) {
            setIsSeeking(true);
            
            const seekPromises: Promise<void>[] = [];
            if (videoPlayer1Ref.current) {
                seekPromises.push(videoPlayer1Ref.current.seek(globalCurrentTime + videoOffsets[0]));
            }
            if (videoPlayer2Ref.current) {
                seekPromises.push(videoPlayer2Ref.current.seek(globalCurrentTime + videoOffsets[1]));
            }
            
            await Promise.all(seekPromises);
            
            setIsPlaying(true);
            videoPlayer1Ref.current?.play();
            videoPlayer2Ref.current?.play();
            
            setIsSeeking(false);
        } else {
            setIsPlaying(false);
            videoPlayer1Ref.current?.pause();
            videoPlayer2Ref.current?.pause();
        }
    };

    const handleOffsetChange = (index: number, value: string) => {
        const newStrings = [...videoOffsetStrings] as [string, string];
        newStrings[index] = value;
        setVideoOffsetStrings(newStrings);
        
        const parsedValue = parseFloat(value);
        if (!isNaN(parsedValue)) {
            const newOffsets = [...videoOffsets] as [number, number];
            newOffsets[index] = parsedValue;
            setVideoOffsets(newOffsets);
        }
    };

    const handleOffsetBlur = (index: number) => {
        const value = videoOffsetStrings[index];
        const parsedValue = parseFloat(value);

        if (isNaN(parsedValue) || value.trim() === '' || value === '-') {
            const newOffsets = [...videoOffsets] as [number, number];
            const newStrings = [...videoOffsetStrings] as [string, string];
            newOffsets[index] = 0;
            newStrings[index] = '0';
            setVideoOffsets(newOffsets);
            setVideoOffsetStrings(newStrings);
        }
    };
    
    const handleResetOffsets = () => {
        setVideoOffsets([0, 0]);
        setVideoOffsetStrings(['0', '0']);
    };
    
    const handleVolumeChange = (index: 0 | 1, newVolume: number) => {
        const newVolumes = [...volumes] as [number, number];
        newVolumes[index] = newVolume;
        setVolumes(newVolumes);
    };

    const formatTime = (timeInSeconds: number) => {
        if (isNaN(timeInSeconds) || timeInSeconds < 0) return '00:00';
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const animate = React.useCallback(() => {
        let leaderTime: number | undefined;
        const video1 = videoPlayer1Ref.current;
        const video2 = videoPlayer2Ref.current;
    
        const isVideo1TimelineLonger = (video1Duration - videoOffsets[0]) >= (video2Duration - videoOffsets[1]);
        const isVideo1IsTimeSource = video1Src && (!video2Src || isVideo1TimelineLonger);

        if (isVideo1IsTimeSource) {
            if (video1) {
                leaderTime = video1.getCurrentTime() - videoOffsets[0];
            }
        } else {
            if (video2 && video2Src) {
                leaderTime = video2.getCurrentTime() - videoOffsets[1];
            }
        }
        
        if (leaderTime !== undefined) {
            if (leaderTime >= effectiveMaxDuration && effectiveMaxDuration > 0) {
                setIsPlaying(false);
                setGlobalCurrentTime(effectiveMaxDuration);
            } else {
                setGlobalCurrentTime(leaderTime);
            }
        }
        
        animationFrameRef.current = requestAnimationFrame(animate);
    }, [video1Src, video2Src, videoOffsets, effectiveMaxDuration, video1Duration, video2Duration]);

    React.useEffect(() => {
        if (isPlaying) {
            animationFrameRef.current = requestAnimationFrame(animate);
        } else {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        }

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [isPlaying, animate]);

    React.useEffect(() => {
        if (seekbarRef.current && maxDuration > 0) {
            seekbarRef.current.value = String((globalCurrentTime / maxDuration) * 100);
        } else if (seekbarRef.current) {
            seekbarRef.current.value = "0";
        }
    }, [globalCurrentTime, maxDuration]);

    const isVideo1TimelineLonger = (video1Duration - videoOffsets[0]) >= (video2Duration - videoOffsets[1]);
    const isVideo1Leader = video1Src ? (!video2Src || isVideo1TimelineLonger) : false;
    const isVideo2Leader = video2Src ? (!video1Src || !isVideo1TimelineLonger) : false;

    return (
        <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans">
            <header className="w-full max-w-6xl mx-auto mb-4">
                <h1 className="text-xl font-bold text-center text-indigo-400 flex items-center justify-center gap-2">
                    <FilmIcon className="w-6 h-6"/>
                    Video Side-by-Side Player
                </h1>
            </header>

            <main className="w-full max-w-6xl mx-auto flex-grow flex flex-col">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        {video1Src ? (
                            <VideoPlayer
                                ref={videoPlayer1Ref}
                                src={video1Src}
                                onFileUpload={() => handleUploadClick('video1')}
                                onUrlLoad={() => handleUrlClick('video1')}
                                onFileDrop={(file) => handleFileDrop(file, 'video1')}
                                isPlaying={isPlaying}
                                onLoaded={setVideo1Duration}
                                onReady={() => handlePlayerReady('video1')}
                                globalCurrentTime={globalCurrentTime}
                                volume={volumes[0]}
                                onVolumeChange={(v) => handleVolumeChange(0, v)}
                                offset={videoOffsets[0]}
                                isLeader={isVideo1Leader}
                                useCrossOrigin={!video1Src?.startsWith('blob:')}
                                crossOriginAttempt={video1CrossOrigin}
                                onCorsError={() => setVideo1CrossOrigin('none')}
                                className="border-2 border-blue-400"
                            />
                        ) : (
                             <div 
                                className={`w-full aspect-video bg-gray-800 rounded-lg flex flex-col items-center justify-center p-4 text-center border-2 border-dashed transition-all duration-200 ${isDraggingOver === 'video1' ? 'border-indigo-500 ring-4 ring-indigo-500/50' : 'border-gray-700'}`}
                                onDragOver={(e) => handleDragOver(e, 'video1')}
                                onDragEnter={(e) => handleDragOver(e, 'video1')}
                                onDragLeave={handleDragLeave}
                                onDrop={(e) => handleDrop(e, 'video1')}
                             >
                                {isLoading.status && isLoading.slot === 'video1' ? (
                                    <>
                                        <SpinnerIcon className="w-12 h-12 animate-spin text-indigo-400" />
                                        <p className="mt-4 text-gray-300">Loading video...</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="mb-4 text-gray-300">{isDraggingOver === 'video1' ? 'Drop video file here' : 'Load video for the first player.'}</p>
                                        <div className="flex gap-4">
                                             <button
                                                onClick={() => handleUploadClick('video1')}
                                                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-lg font-semibold transition-colors"
                                            >
                                                Upload File
                                            </button>
                                            <button
                                                onClick={() => handleUrlClick('video1')}
                                                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-lg font-semibold transition-colors"
                                            >
                                                Enter URL
                                            </button>
                                        </div>
                                    </>
                                )}
                             </div>
                        )}
                    </div>
                    <div className="flex flex-col">
                        {video2Src ? (
                            <VideoPlayer
                                ref={videoPlayer2Ref}
                                src={video2Src}
                                onFileUpload={() => handleUploadClick('video2')}
                                onUrlLoad={() => handleUrlClick('video2')}
                                onFileDrop={(file) => handleFileDrop(file, 'video2')}
                                isPlaying={isPlaying}
                                onLoaded={setVideo2Duration}
                                onReady={() => handlePlayerReady('video2')}
                                globalCurrentTime={globalCurrentTime}
                                volume={volumes[1]}
                                onVolumeChange={(v) => handleVolumeChange(1, v)}
                                offset={videoOffsets[1]}
                                isLeader={isVideo2Leader}
                                useCrossOrigin={!video2Src?.startsWith('blob:')}
                                crossOriginAttempt={video2CrossOrigin}
                                onCorsError={() => setVideo2CrossOrigin('none')}
                                className="border-2 border-yellow-400"
                            />
                        ) : (
                            <div 
                                className={`w-full aspect-video bg-gray-800 rounded-lg flex flex-col items-center justify-center p-4 text-center border-2 border-dashed transition-all duration-200 ${isDraggingOver === 'video2' ? 'border-indigo-500 ring-4 ring-indigo-500/50' : 'border-gray-700'}`}
                                onDragOver={(e) => handleDragOver(e, 'video2')}
                                onDragEnter={(e) => handleDragOver(e, 'video2')}
                                onDragLeave={handleDragLeave}
                                onDrop={(e) => handleDrop(e, 'video2')}
                            >
                                {isLoading.status && isLoading.slot === 'video2' ? (
                                    <>
                                        <SpinnerIcon className="w-12 h-12 animate-spin text-indigo-400" />
                                        <p className="mt-4 text-gray-300">Loading video...</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="mb-4 text-gray-300">{isDraggingOver === 'video2' ? 'Drop video file here' : 'Load video for the second player.'}</p>
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => handleUploadClick('video2')}
                                                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-lg font-semibold transition-colors"
                                            >
                                                Upload File
                                            </button>
                                            <button
                                                onClick={() => handleUrlClick('video2')}
                                                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-lg font-semibold transition-colors"
                                            >
                                                Enter URL
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {(video1Src || video2Src) && (
                     <div className="w-full mt-4">
                        <div className="w-full h-32 bg-gray-800 rounded-lg">
                            <Waveform
                                audioBuffer1={audioBuffer1}
                                duration1={video1Duration}
                                currentTime1={globalCurrentTime + videoOffsets[0]}
                                audioBuffer2={audioBuffer2}
                                duration2={video2Duration}
                                currentTime2={globalCurrentTime + videoOffsets[1]}
                                timeWindowSeconds={6}
                                volume1={volumes[0]}
                                volume2={volumes[1]}
                                error1={waveformError1}
                                error2={waveformError2}
                                loadingMessage1={waveformLoadingMessage1}
                                loadingMessage2={waveformLoadingMessage2}
                            />
                        </div>
                    </div>
                )}

                <div className="w-full bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 mt-4 space-y-4">
                    <div className="flex items-center gap-4">
                        <button onClick={togglePlayPause} className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors" disabled={isSeeking}>
                            {isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
                        </button>
                        <span className="text-sm font-mono">{formatTime(globalCurrentTime)}</span>
                        <input
                            ref={seekbarRef}
                            type="range"
                            min="0"
                            max="100"
                            step="0.1"
                            defaultValue="0"
                            onMouseDown={handleMouseDownOnSeekBar}
                            onTouchStart={handleMouseDownOnSeekBar}
                            onChange={handleSeekBarChange}
                            onMouseUp={handleMouseUpOnSeekBar}
                            onTouchEnd={handleMouseUpOnSeekBar}
                            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                            disabled={(!video1Src && !video2Src) || isSeeking}
                        />
                        <span className="text-sm font-mono">{formatTime(maxDuration)}</span>
                    </div>
                </div>
                
                <div className="w-full bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 mt-4 flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
                    <div className="flex items-center gap-2">
                         <label htmlFor="offset1" className="text-sm text-gray-300 whitespace-nowrap">Video 1 Offset (s):</label>
                         <input
                            id="offset1"
                            type="number"
                            step="0.1"
                            value={videoOffsetStrings[0]}
                            onChange={(e) => handleOffsetChange(0, e.target.value)}
                            onBlur={() => handleOffsetBlur(0)}
                            className="bg-gray-700 border border-gray-600 rounded-md px-2 py-1 w-20 text-center text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                         />
                    </div>

                    <button 
                        onClick={handleResetOffsets} 
                        className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
                        title="Reset Offsets"
                    >
                        <ArrowPathIcon className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-2">
                        <label htmlFor="offset2" className="text-sm text-gray-300 whitespace-nowrap">Video 2 Offset (s):</label>
                         <input
                            id="offset2"
                            type="number"
                            step="0.1"
                            value={videoOffsetStrings[1]}
                            onChange={(e) => handleOffsetChange(1, e.target.value)}
                            onBlur={() => handleOffsetBlur(1)}
                            className="bg-gray-700 border border-gray-600 rounded-md px-2 py-1 w-20 text-center text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                         />
                    </div>
                </div>

                 <UrlInputModal 
                    isOpen={isUrlModalOpen}
                    onClose={() => setIsUrlModalOpen(false)}
                    onLoadUrl={handleUrlSubmit}
                 />

                 <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="video/*"
                 />
            </main>
            <footer className="text-center text-gray-500 text-sm mt-4">
                <p>A React-based video comparison tool.</p>
            </footer>
        </div>
    );
};


// ========= From original index.tsx (entry point) =========
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
