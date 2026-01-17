import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

const Biomarker = () => {
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    // Smooth spring animation for mouse movement
    const mouseX = useSpring(x, { stiffness: 50, damping: 20 })
    const mouseY = useSpring(y, { stiffness: 50, damping: 20 })

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e
        const { innerWidth, innerHeight } = window
        x.set((clientX / innerWidth) - 0.5)
        y.set((clientY / innerHeight) - 0.5)
    }

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <div style={{ position: 'relative', width: '300px', height: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="300" height="300" viewBox="0 0 200 200">
                <defs>
                    <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2f81f7" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#a371f7" stopOpacity="0.6" />
                    </linearGradient>
                </defs>

                {/* Abstract "Cell" or "Biomarker" shape that breathes and reacts */}
                <motion.path
                    d="M100,20 C140,20 180,60 180,100 C180,140 140,180 100,180 C60,180 20,140 20,100 C20,60 60,20 100,20 Z"
                    fill="url(#glow)"
                    animate={{
                        d: [
                            "M100,20 C150,20 180,50 180,100 C180,150 150,180 100,180 C50,180 20,150 20,100 C20,50 50,20 100,20 Z",
                            "M100,30 C130,10 190,70 180,100 C170,130 130,190 100,180 C70,170 10,130 20,100 C30,70 70,10 100,30 Z",
                            "M100,20 C150,20 180,50 180,100 C180,150 150,180 100,180 C50,180 20,150 20,100 C20,50 50,20 100,20 Z"
                        ]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        x: useTransform(mouseX, [-0.5, 0.5], [-20, 20]),
                        y: useTransform(mouseY, [-0.5, 0.5], [-20, 20]),
                    }}
                />

                {/* Core Nucleus */}
                <motion.circle
                    cx="100" cy="100" r="40"
                    fill="rgba(255,255,255,0.1)"
                    style={{
                        x: useTransform(mouseX, [-0.5, 0.5], [10, -10]),
                        y: useTransform(mouseY, [-0.5, 0.5], [10, -10]),
                    }}
                />
            </svg>
        </div>
    )
}

export default Biomarker
