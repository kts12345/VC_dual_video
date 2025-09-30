import React, { useRef, useEffect, useState, useCallback } from 'react';
import { InfoIcon } from './icons/InfoIcon';

interface WaveformProps {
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
}

const PADDING_SECONDS = 4;

const Waveform: React.FC<WaveformProps> = ({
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
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [processedData1, setProcessedData1] = useState<Float32Array | null>(null);
    const [processedData2, setProcessedData2] = useState<Float32Array | null>(null);
    const [isProcessing1, setIsProcessing1] = useState(false);
    const [isProcessing2, setIsProcessing2] = useState(false);
    const animationFrameRef = useRef<number | null>(null);

    const processAudio = useCallback(async (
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

    useEffect(() => {
        if (audioBuffer1) {
            processAudio(audioBuffer1, setProcessedData1, setIsProcessing1);
        } else {
            setProcessedData1(null);
        }
    }, [audioBuffer1, processAudio]);

    useEffect(() => {
        if (audioBuffer2) {
            processAudio(audioBuffer2, setProcessedData2, setIsProcessing2);
        } else {
            setProcessedData2(null);
        }
    }, [audioBuffer2, processAudio]);

    const draw = useCallback(() => {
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

            const windowSeconds = timeWindowSeconds;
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

        if (processedData1 && audioBuffer1 && duration1 !== undefined && currentTime1 !== undefined && volume1 > 0) {
            drawWave(processedData1, duration1, currentTime1, '#60a5fa');
        }

        if (processedData2 && audioBuffer2 && duration2 !== undefined && currentTime2 !== undefined && volume2 > 0) {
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

    useEffect(() => {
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

export default Waveform;