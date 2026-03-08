import React from 'react'
import { LuGithub, LuLinkedin, LuTwitter } from 'react-icons/lu'

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 items-center gap-6">
                {/* Brand */}
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2 md:mb-0">
                    <span className="text-2xl font-bold text-cyan-700 tracking-tight">SnapErase.AI</span>
                </div>
                {/* Social Links */}
                <div className="flex gap-5 justify-center mb-2 md:mb-0">
                    <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-600 transition">
                        <LuGithub size={24} />
                    </a>
                    <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-600 transition">
                        <LuTwitter size={24} />
                    </a>
                    <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-600 transition">
                        <LuLinkedin size={24} />
                    </a>
                </div>
                {/* Copyright */}
                <div className="text-gray-400 text-sm text-center md:text-right">
                    © {new Date().getFullYear()} SnapErase.AI. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer