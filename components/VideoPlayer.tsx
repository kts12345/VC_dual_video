import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import { FullscreenEnterIcon } from './icons/FullscreenEnterIcon';
import { FullscreenExitIcon } from './icons/FullscreenExitIcon';
import { UploadIcon } from './icons/UploadIcon';
import { VolumeHighIcon } from './icons/VolumeHighIcon';
import { VolumeMuteIcon } from './icons/VolumeMuteIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface VideoPlayerProps {
    src: string;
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

export interface VideoPlayerHandle {
    play: () => void;
    pause: () => void;
    seek: (time: number) => Promise<void>;
    getCurrentTime: () => number;
    getVideoElement: () => HTMLVideoElement | null;
}

export const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(({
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
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const lastVolumeRef = useRef<number>(volume);

    useEffect(() => {
        if (volume > 0) {
            lastVolumeRef.current = volume;
        }
    }, [volume]);

    // When the src prop changes (new video), reset the ready state.
    // The parent component is responsible for resetting the crossOriginAttempt state.
    useEffect(() => {
        setIsReady(false);
    }, [src]);

    useImperativeHandle(ref, () => ({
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
        seek: (time: number) => {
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

    useEffect(() => {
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

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.volume = volume;
            videoRef.current.muted = volume === 0;
        }
    }, [volume]);

    useEffect(() => {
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
            // If the first attempt with `crossOrigin="anonymous"` fails,
            // notify the parent component to trigger a retry.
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

    useEffect(() => {
        const handler = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', handler);
        return () => document.removeEventListener('fullscreenchange', handler);
    }, []);
    
    const formatTime = (timeInSeconds: number): string => {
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
                src={src}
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