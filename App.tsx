import React, { useState, useRef, useEffect, useCallback } from 'react';
import { VideoPlayer, VideoPlayerHandle } from './components/VideoPlayer';
import Waveform from './components/Waveform';
import { PlayIcon } from './components/icons/PlayIcon';
import { PauseIcon } from './components/icons/PauseIcon';
import { FilmIcon } from './components/icons/FilmIcon';
import { ArrowPathIcon } from './components/icons/ArrowPathIcon';
import { UrlInputModal } from './components/UrlInputModal';
import { SpinnerIcon } from './components/icons/SpinnerIcon';

type PendingSeek = {
    slot: 'video1' | 'video2';
    time: number;
    resumePlay: boolean;
};

const App: React.FC = () => {
    // State for Videos
    const [video1Src, setVideo1Src] = useState<string | null>(null);
    const [video2Src, setVideo2Src] = useState<string | null>(null);
    const [video1Duration, setVideo1Duration] = useState(0);
    const [video2Duration, setVideo2Duration] = useState(0);
    const [activeUploader, setActiveUploader] = useState<'video1' | 'video2' | null>(null);
    const [videoOffsets, setVideoOffsets] = useState<[number, number]>([0, 0]);
    const [videoOffsetStrings, setVideoOffsetStrings] = useState<[string, string]>(['0', '0']);
    const [audioBuffer1, setAudioBuffer1] = useState<AudioBuffer | null>(null);
    const [audioBuffer2, setAudioBuffer2] = useState<AudioBuffer | null>(null);
    const [waveformError1, setWaveformError1] = useState<string | null>(null);
    const [waveformError2, setWaveformError2] = useState<string | null>(null);
    const [waveformLoadingMessage1, setWaveformLoadingMessage1] = useState<string | null>(null);
    const [waveformLoadingMessage2, setWaveformLoadingMessage2] = useState<string | null>(null);
    const [video1CrossOrigin, setVideo1CrossOrigin] = useState<'anonymous' | 'none'>('anonymous');
    const [video2CrossOrigin, setVideo2CrossOrigin] = useState<'anonymous' | 'none'>('anonymous');
    
    // Global Player State
    const [isPlaying, setIsPlaying] = useState(false);
    const [globalCurrentTime, setGlobalCurrentTime] = useState(0);
    const [volumes, setVolumes] = useState<[number, number]>([0.5, 0.5]);
    
    // Lock to prevent concurrent seeking operations
    const [isSeeking, setIsSeeking] = useState(false);
    
    // UI State
    const [isUrlModalOpen, setIsUrlModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState<{slot: 'video1' | 'video2' | null, status: boolean}>({slot: null, status: false});
    const [pendingSeek, setPendingSeek] = useState<PendingSeek | null>(null);
    const [isDraggingOver, setIsDraggingOver] = useState<'video1' | 'video2' | null>(null);


    // Refs for imperative control
    const videoPlayer1Ref = useRef<VideoPlayerHandle>(null);
    const videoPlayer2Ref = useRef<VideoPlayerHandle>(null);
    const wasPlayingBeforeSeek = useRef(false);
    const audioContextRef = useRef<AudioContext | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const seekbarRef = useRef<HTMLInputElement>(null);
    const animationFrameRef = useRef<number | undefined>(undefined);

    const rawMaxDuration = Math.max(video1Duration, video2Duration, 0);
    const effectiveMaxDuration = Math.max(video1Duration - videoOffsets[0], video2Duration - videoOffsets[1], 0);
    const maxDuration = Math.max(rawMaxDuration, effectiveMaxDuration);

    useEffect(() => {
        try {
             audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser.", e);
        }
       
        return () => {
            audioContextRef.current?.close();
        };
    }, []);
    
    const handlePlayerReady = useCallback((slot: 'video1' | 'video2') => {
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
    
        // Reset all relevant states for the slot and set the new source/CORS state.
        // This will all be batched into a single render by React.
        setAudioBuffer(null);
        setWaveformError(null);
        setDuration(0);
        setLoadingMessage(null);
        setCrossOrigin('anonymous');
        setSrc(url);
    
        // --- Now handle processing based on source type ---
        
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
    
        // --- Logic for remote URLs (stream first, fetch in background) ---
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
            // Optional: Show an error for invalid file types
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

    const handleMouseUpOnSeekBar = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (maxDuration <= 0 || isSeeking) return;
    
        setIsSeeking(true);
        const seekTime = (parseFloat(e.target.value) / 100) * maxDuration;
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

    const formatTime = (timeInSeconds: number): string => {
        if (isNaN(timeInSeconds) || timeInSeconds < 0) return '00:00';
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const animate = useCallback(() => {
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

    useEffect(() => {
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

    useEffect(() => {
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
                            onMouseUp={handleMouseUpOnSeekBar as any}
                            onTouchEnd={handleMouseUpOnSeekBar as any}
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

export default App;