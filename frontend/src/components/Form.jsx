import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Form = () => {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('idle') // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email) return
        setStatus('submitting')
        // Simulate API call
        setTimeout(() => {
            setStatus('success')
        }, 1500)
    }

    return (
        <motion.form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', margin: '2rem auto' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'success'}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        borderRadius: '8px',
                        border: '1px solid #30363d',
                        backgroundColor: '#0d1117',
                        color: '#c9d1d9',
                        fontSize: '1rem'
                    }}
                />
                <button
                    type="submit"
                    disabled={status !== 'idle'}
                    style={{
                        padding: '0 2rem',
                        borderRadius: '8px',
                        backgroundColor: status === 'success' ? '#238636' : '#2f81f7',
                        color: 'white',
                        fontWeight: '600',
                        opacity: status === 'idle' ? 1 : 0.7
                    }}
                >
                    {status === 'idle' ? 'Join' : status === 'submitting' ? '...' : 'Joined!'}
                </button>
            </div>
            {status === 'success' && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ color: '#3fb950', textAlign: 'center' }}
                >
                    Thank you! We'll be in touch.
                </motion.p>
            )}
        </motion.form>
    )
}

export default Form
