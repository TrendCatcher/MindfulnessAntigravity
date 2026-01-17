import React from 'react'
import Biomarker from './Biomarker'
import { motion } from 'framer-motion'

const Hero = () => {
    return (
        <section style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '2rem'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Biomarker />
            </motion.div>

            <motion.h1
                style={{ fontSize: '3rem', fontWeight: 'bold', margin: '2rem 0 1rem' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
            >
                Wavy
            </motion.h1>

            <motion.p
                style={{ fontSize: '1.2rem', color: '#8b949e', maxWidth: '600px' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
            >
                Your digital patterns reveal your stress.<br />
                We help you find your balance again.
            </motion.p>
        </section>
    )
}

export default Hero
